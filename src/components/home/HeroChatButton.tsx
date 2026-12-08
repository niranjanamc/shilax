"use client";

export default function HeroChatButton() {
  return (
    <button
      type="button"
      className="btn btn-outline btn-lg"
      onClick={() => (window as unknown as { __openChat?: () => void }).__openChat?.()}
    >
      💬 Chat with Shilax AI
    </button>
  );
}
