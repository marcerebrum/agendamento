export const useSidebar = () => {
  const isCollapsed = useState('sidebar-collapsed', () => false)

  const toggle = () => {
    isCollapsed.value = !isCollapsed.value
  }

  const expand = () => {
    isCollapsed.value = false
  }

  const collapse = () => {
    isCollapsed.value = true
  }

  return {
    isCollapsed,
    toggle,
    expand,
    collapse
  }
}
