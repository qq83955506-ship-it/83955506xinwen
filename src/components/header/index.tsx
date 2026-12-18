import { Link } from "@tanstack/react-router"
import { useIsFetching } from "@tanstack/react-query"
import type { SourceID } from "@shared/types"
import { NavBar } from "../navbar"
import { Menu } from "./menu"
import { currentSourcesAtom, goToTopAtom } from "~/atoms"

function GoTop() {
  const { ok, fn: goToTop } = useAtomValue(goToTopAtom)
  return (
    <button
      type="button"
      title="Go To Top"
      className={$("i-ph:arrow-fat-up-duotone", ok ? "op-50 btn" : "op-0")}
      onClick={goToTop}
    />
  )
}

function Search() {
  const { toggle } = useSearchBar()
  return (
    <button type="button" title="搜索" className="i-ph:magnifying-glass-duotone btn" onClick={() => toggle(true)} />
  )
}

function ThemeToggle() {
  const { isDark, toggleDark } = useDark()
  return (
    <button type="button" title={isDark ? "浅色模式" : "深色模式"} className={$("btn", isDark ? "i-ph:sun-dim-duotone" : "i-ph:moon-stars-duotone")} onClick={toggleDark} />
  )
}

function Refresh() {
  const currentSources = useAtomValue(currentSourcesAtom)
  const { refresh } = useRefetch()
  const refreshAll = useCallback(() => refresh(...currentSources), [refresh, currentSources])

  const isFetching = useIsFetching({
    predicate: (query) => {
      const [type, id] = query.queryKey as ["source" | "entire", SourceID]
      return (type === "source" && currentSources.includes(id)) || type === "entire"
    },
  })

  return (
    <button
      type="button"
      title="Refresh"
      className={$("i-ph:arrow-counter-clockwise-duotone btn", isFetching && "animate-spin i-ph:circle-dashed-duotone")}
      onClick={refreshAll}
    />
  )
}

export function Header() {
  return (
    <>
      <span className="flex justify-self-start">
        <Link to="/" className="flex gap-2 items-center">
          <div className="h-10 w-10 bg-cover ns-logo" title="logo" style={{ backgroundImage: "url(/icon.svg)" }} />
          <span className="ns-brand">
            <span className="ns-brand-name">楠神<span className="ns-brand-accent">资讯</span></span>
            <span className="ns-brand-sub">实时热点 · 一站看完</span>
          </span>
        </Link>
      </span>
      <span className="justify-self-center">
        <span className="hidden md:(inline-block)">
          <NavBar />
        </span>
      </span>
      <span className="justify-self-end flex gap-2 items-center text-xl text-primary-600 dark:text-primary">
        <GoTop />
        <Refresh />
        <Search />
        <ThemeToggle />
        <Menu />
      </span>
    </>
  )
}
