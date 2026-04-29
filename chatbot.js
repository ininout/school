function sendMessage() {
    const inputField = document.getElementById('user-input');
    const message = inputField.value.trim();

    if (message === '') return;

    addMessage(message, 'user');
    inputField.value = '';

    setTimeout(() => {
        const response = getBotResponse(message);
        addMessage(response, 'bot');
    }, 500); 
}

function handleKeyPress(event) {
    if (event.key === 'Enter') {
        sendMessage();
    }
}

function addMessage(text, sender) {
    const chatBox = document.getElementById('chat-box');
    const msgDiv = document.createElement('div');
    msgDiv.classList.add('message');
    msgDiv.classList.add(sender);
    msgDiv.innerText = text;

    chatBox.appendChild(msgDiv);
    chatBox.scrollTop = chatBox.scrollHeight; 
}

function getBotResponse(msg) {
    const cleanMsg = msg.toLowerCase().replace(/ /g, '');

    if (cleanMsg.includes('안녕')) {
        return '안녕하세요! 만나서 반갑습니다. 무엇을 도와드릴까요?';
    } else if (cleanMsg.includes('추천') || cleanMsg.includes('책알려')) {
        return '추천 도서로는 "강아지똥"과 "마당을 나온 암탉"이 있습니다. 도서관에서 찾아보세요.';
    } else if (cleanMsg.includes('게임')) {
        return '게임 메뉴에서 KDC 분류 퀴즈와 책벌레 퇴치 슈팅 게임을 즐길 수 있습니다.';
    } else if (cleanMsg.includes('이름')) {
        return '저는 햇살 초등학교 도서관 챗봇입니다.';
    } else if (cleanMsg.includes('위치') || cleanMsg.includes('어디')) {
        return '햇살 초등학교 도서관은 본관 2층에 있습니다.';
    } else {
        const responses = [
            '좋은 질문이네요. 도서관 사서 선생님께 여쭤보는 것도 좋습니다.',
            '햇살 초등학교 도서관에는 유익한 책들이 많이 있습니다.',
            '원하시는 책 장르를 말씀해 주시면 더 자세히 안내해 드리겠습니다.',
            '독서는 마음의 양식입니다.',
            '이해하지 못했습니다. 다시 한 번 말씀해 주시겠어요?'
        ];
        return responses[Math.floor(Math.random() * responses.length)];
    }
}
