interface ProfileStatsProps {
  chatsCount: number
  messagesCount: number
  tokensCount: number
}

export function ProfileStats({ chatsCount, messagesCount, tokensCount }: ProfileStatsProps) {
  return (
    <div className="grid grid-cols-3 gap-4 rounded-xl bg-card p-4">
      <div className="text-center">
        <p className="text-2xl font-bold text-foreground">{chatsCount}</p>
        <p className="text-sm text-muted">Chats</p>
      </div>
      <div className="text-center">
        <p className="text-2xl font-bold text-foreground">{messagesCount}</p>
        <p className="text-sm text-muted">Messages</p>
      </div>
      <div className="text-center">
        <p className="text-2xl font-bold text-primary">{tokensCount}</p>
        <p className="text-sm text-muted">Tokens</p>
      </div>
    </div>
  )
}
