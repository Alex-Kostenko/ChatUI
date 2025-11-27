import { getCharacters } from "@/lib/actions/data"
import { ChatListPage } from "@/components/chat/chat-list-page"

export default async function ChatPage() {
  const characters = await getCharacters()
  return <ChatListPage characters={characters} />
}
