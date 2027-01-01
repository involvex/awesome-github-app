import {
  FlatList,
  Pressable,
  RefreshControl,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import {
  useMyRepos,
  useStarRepo,
  useUnstarRepo,
  type RepoFilter,
} from "../../../lib/api/hooks";
import { getScreenBackground, useAppTheme } from "../../../lib/theme";
import { SkeletonCard, EmptyState } from "../../../components/ui";
import { LanguageDot } from "../../../components/ui/LanguageDot";
import { ChipFilter } from "../../../components/ui/ChipFilter";
import { useToast } from "../../../contexts/ToastContext";
import { StatBar } from "../../../components/ui/StatBar";
import { getItem, setItem } from "../../../lib/storage";
import { formatDistanceToNow } from "date-fns";
import { haptic } from "../../../lib/haptics";
import { Ionicons } from "@expo/vector-icons";
import { useEffect, useState } from "react";
import { useRouter } from "expo-router";

type MyRepo = NonNullable<
  ReturnType<typeof useMyRepos>["data"]
>["pages"][number][number];

const FILTERS: { label: string; value: RepoFilter }[] = [
  { label: "Owner", value: "owner" },
  { label: "All", value: "all" },
  { label: "Public", value: "public" },
  { label: "Private", value: "private" },
  { label: "Forked", value: "forks" },
];

function RepoCard({
  item,
  isStarred,
  onToggleStar,
}: {
  item: MyRepo;
  isStarred: boolean;
  onToggleStar: (next: boolean) => void;
}) {
  const theme = useAppTheme();
  const router = useRouter();
  const { showToast } = useToast();
  const starMutation = useStarRepo(item.owner.login, item.name);
  const unstarMutation = useUnstarRepo(item.owner.login, item.name);

  async function handleStarPress() {
    if (isStarred) {
      try {
        await unstarMutation.mutateAsync();
        onToggleStar(false);
        haptic("success");
      } catch {
        showToast("Failed to unstar repository", "error");
      }
    } else {
      try {
        await starMutation.mutateAsync();
        onToggleStar(true);
        haptic("success");
      } catch {
        showToast("Failed to star repository", "error");
      }
    }
  }

  return (
    <Pressable
      style={[
        styles.card,
        { backgroundColor: theme.surface, borderColor: theme.border },
      ]}
      onPress={() => {
        haptic("light");
        router.push(`/repo/${item.owner.login}/${item.name}`);
      }}
    >
      <View style={styles.cardHeader}>
        <Text style={[styles.repoName, { color: theme.primary }]}>
          {item.name}
        </Text>
        {item.private && (
          <View style={[styles.privateTag, { borderColor: theme.border }]}>
            <Ionicons
              name="lock-closed"
              size={10}
              color={theme.subtle}
            />
            <Text style={[styles.privateText, { color: theme.subtle }]}>
              Private
            </Text>
          </View>
        )}
        {item.fork && (
          <View style={[styles.privateTag, { borderColor: theme.border }]}>
            <Ionicons
              name="git-branch"
              size={10}
              color={theme.subtle}
            />
            <Text style={[styles.privateText, { color: theme.subtle }]}>
              Fork
            </Text>
          </View>
        )}
        <Pressable
          hitSlop={8}
          onPress={handleStarPress}
          accessibilityLabel={
            isStarred ? "Unstar repository" : "Star repository"
          }
        >
          <Ionicons
            name={isStarred ? "star" : "star-outline"}
            size={18}
            color={isStarred ? theme.primary : theme.muted}
          />
        </Pressable>
      </View>
      {!!item.description && (
        <Text
          style={[styles.desc, { color: theme.subtle }]}
          numberOfLines={2}
        >
          {item.description}
        </Text>
      )}
      <View style={styles.meta}>
        <LanguageDot language={item.language} />
        <StatBar
          stars={item.stargazers_count}
          forks={item.forks_count}
        />
        {item.updated_at && (
          <Text style={[styles.time, { color: theme.muted }]}>
            Updated{" "}
            {formatDistanceToNow(new Date(item.updated_at), {
              addSuffix: true,
            })}
          </Text>
        )}
      </View>
    </Pressable>
  );
}

export default function ReposScreen() {
  const theme = useAppTheme();
  const [filter, setFilter] = useState<RepoFilter>("owner");
  const [search, setSearch] = useState("");
  const [starredSet, setStarredSet] = useState<Set<number | string>>(new Set());
  const [starredLoaded, setStarredLoaded] = useState(false);
  const { data, isLoading, fetchNextPage, hasNextPage, refetch, isRefetching } =
    useMyRepos(filter, "updated");

  useEffect(() => {
    getItem("starred_repo_ids").then(stored => {
      if (stored) {
        try {
          const ids = JSON.parse(stored) as (number | string)[];
          setStarredSet(new Set(ids));
        } catch {
          // ignore parse errors
        }
      }
      setStarredLoaded(true);
    });
  }, []);

  useEffect(() => {
    if (!starredLoaded) return;
    setItem("starred_repo_ids", JSON.stringify([...starredSet]));
  }, [starredSet, starredLoaded]);
  const allRepos = data?.pages.flat() ?? [];
  const filtered = search
    ? allRepos.filter((r: MyRepo) =>
        r.name.toLowerCase().includes(search.toLowerCase()),
      )
    : allRepos;

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: getScreenBackground(theme) },
      ]}
    >
      <View style={[styles.header, { borderBottomColor: theme.border }]}>
        <Text style={[styles.headerTitle, { color: theme.text }]}>
          Repositories
        </Text>
        <View
          style={[
            styles.searchBar,
            { backgroundColor: theme.surface, borderColor: theme.border },
          ]}
        >
          <Ionicons
            name="search"
            size={15}
            color={theme.muted}
          />
          <TextInput
            style={[styles.searchInput, { color: theme.text }]}
            placeholder="Find a repository…"
            placeholderTextColor={theme.muted}
            value={search}
            onChangeText={setSearch}
          />
        </View>
        <ChipFilter
          options={FILTERS}
          value={filter}
          onChange={setFilter}
        />
      </View>

      {isLoading ? (
        <View style={styles.skeletonList}>
          {[1, 2, 3, 4, 5].map(i => (
            <SkeletonCard key={i} />
          ))}
        </View>
      ) : (
        <FlatList
          data={filtered}
          keyExtractor={item => String(item.id)}
          renderItem={({ item }) => (
            <RepoCard
              item={item}
              isStarred={starredSet.has(item.id)}
              onToggleStar={next =>
                setStarredSet(prev => {
                  const nextSet = new Set(prev);
                  if (next) nextSet.add(item.id);
                  else nextSet.delete(item.id);
                  return nextSet;
                })
              }
            />
          )}
          contentContainerStyle={styles.list}
          onEndReached={() => hasNextPage && fetchNextPage()}
          onEndReachedThreshold={0.4}
          initialNumToRender={10}
          maxToRenderPerBatch={10}
          windowSize={5}
          removeClippedSubviews={true}
          refreshControl={
            <RefreshControl
              refreshing={isRefetching}
              onRefresh={() => {
                void refetch();
              }}
            />
          }
          ListEmptyComponent={
            <EmptyState
              icon="book-outline"
              title="No repositories found"
              description={
                search
                  ? "Try a different search term or filter."
                  : "Repos will appear here once you have some."
              }
            />
          }
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    paddingTop: 56,
    paddingBottom: 4,
    paddingHorizontal: 16,
    borderBottomWidth: StyleSheet.hairlineWidth,
    gap: 10,
  },
  headerTitle: { fontSize: 28, fontWeight: "800" },
  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 10,
    borderWidth: 1,
    paddingHorizontal: 10,
    paddingVertical: 8,
    gap: 8,
  },
  searchInput: { flex: 1, fontSize: 14 },
  loader: { flex: 1 },
  skeletonList: { padding: 12, gap: 10 },
  list: { padding: 12, gap: 10 },
  card: {
    borderRadius: 12,
    padding: 14,
    borderWidth: StyleSheet.hairlineWidth,
    gap: 6,
  },
  cardHeader: { flexDirection: "row", alignItems: "center", gap: 6 },
  repoName: { fontSize: 15, fontWeight: "700", flex: 1 },
  privateTag: {
    flexDirection: "row",
    alignItems: "center",
    gap: 3,
    borderWidth: 1,
    borderRadius: 6,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  privateText: { fontSize: 11 },
  desc: { fontSize: 13, lineHeight: 18 },
  meta: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    flexWrap: "wrap",
  },
  time: { fontSize: 11 },
  empty: { textAlign: "center", marginTop: 80, fontSize: 15 },
});
