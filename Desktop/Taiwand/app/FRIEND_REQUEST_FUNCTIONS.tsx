// ===== ДОБАВЬ ЭТИ ФУНКЦИИ В page.tsx ПОСЛЕ loadMessages =====

// Принять запрос в друзья
const acceptFriendRequest = (requestId: string) => {
  if (!socketRef.current) return
  console.log("✅ Принимаем запрос:", requestId)
  socketRef.current.emit("accept_friend_request", { requestId })
  setFriendRequests((prev) => prev.filter((r) => r.id !== requestId))
}

// Отклонить запрос в друзья
const rejectFriendRequest = (requestId: string) => {
  if (!socketRef.current) return
  console.log("❌ Отклоняем запрос:", requestId)
  socketRef.current.emit("reject_friend_request", { requestId })
  setFriendRequests((prev) => prev.filter((r) => r.id !== requestId))
}

// Начать приватный чат (теперь отправляет запрос в друзья)
const startPrivateChat = (user: User) => {
  if (!currentUser || !socketRef.current) return
  if (user.id === currentUser.id) {
    setError("Нельзя создать чат с самим собой")
    return
  }

  const chatId = `private_${[currentUser.id, user.id].sort().join("_")}`
  const existingChat = chats.find((chat) => chat.id === chatId)

  if (existingChat) {
    selectChat(existingChat)
    setShowUserSearch(false)
    return
  }

  // Отправляем запрос в друзья
  console.log("👥 Отправляем запрос в друзья:", user.username)
  socketRef.current.emit("create_private_chat", {
    userId: user.id,
    chatId,
    createdBy: currentUser.id,
  })
}


// ===== ДОБАВЬ ЭТОТ JSX В КОНЕЦ КОМПОНЕНТА ПЕРЕД ЗАКРЫВАЮЩИМ </div> =====

{/* Диалог запросов в друзья */}
<Dialog open={showFriendRequests} onOpenChange={setShowFriendRequests}>
  <DialogContent className="max-w-md">
    <DialogHeader>
      <DialogTitle className="flex items-center gap-2">
        <UserPlus className="h-5 w-5" />
        {t.friendRequests || "Запросы в друзья"}
      </DialogTitle>
    </DialogHeader>
    <div className="space-y-3 max-h-96 overflow-y-auto">
      {friendRequests.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          <UserPlus className="h-12 w-12 mx-auto mb-3 opacity-50" />
          <p>Нет новых запросов</p>
        </div>
      ) : (
        friendRequests.map((request) => (
          <div
            key={request.id}
            className="flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
          >
            <div className="flex items-center gap-3 flex-1">
              <Avatar className="h-12 w-12">
                {request.from.avatar ? (
                  <AvatarImage src={request.from.avatar} />
                ) : (
                  <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-600 text-white">
                    {request.from.username.charAt(1) || request.from.fullName.charAt(0)}
                  </AvatarFallback>
                )}
              </Avatar>
              <div className="flex-1 min-w-0">
                <p className="font-medium truncate">{request.from.username}</p>
                <p className="text-sm text-gray-500 truncate">{request.from.fullName}</p>
                <p className="text-xs text-gray-400">
                  {new Date(request.createdAt).toLocaleDateString("ru-RU")}
                </p>
              </div>
            </div>
            <div className="flex gap-2 ml-2">
              <Button
                size="sm"
                onClick={() => acceptFriendRequest(request.id)}
                className="bg-green-600 hover:bg-green-700 text-white"
              >
                ✓
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={() => rejectFriendRequest(request.id)}
                className="hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-900/20"
              >
                ✕
              </Button>
            </div>
          </div>
        ))
      )}
    </div>
  </DialogContent>
</Dialog>


// ===== ДОБАВЬ ЭТУ КНОПКУ В БОКОВУЮ ПАНЕЛЬ (где кнопки Settings, Search и т.д.) =====

<Button
  variant="ghost"
  size="icon"
  className="relative"
  onClick={() => setShowFriendRequests(true)}
  title="Запросы в друзья"
>
  <UserPlus className="h-5 w-5" />
  {friendRequests.length > 0 && (
    <Badge className="absolute -top-1 -right-1 h-5 w-5 p-0 flex items-center justify-center bg-red-500 text-white text-xs">
      {friendRequests.length}
    </Badge>
  )}
</Button>


// ===== ОБНОВИ ФУНКЦИЮ searchUsers (если она есть) =====
// Добавь вызов startPrivateChat при клике на пользователя из результатов поиска

// Пример:
<div onClick={() => startPrivateChat(user)}>
  {/* ... содержимое карточки пользователя ... */}
</div>
