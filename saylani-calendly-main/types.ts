export interface Message {
    id: number;
    text: React.ReactNode;
    sender: 'user' | 'bot';
    options?: string[];
}

export interface Student {
    name: string;
    contact: string;
    course: string;
}

export interface Course {
    id: string;
    title: string;
    description: string;
    icon: React.ReactNode;
}

export enum ChatState {
    GREETING,
    MAIN_MENU,
    ROTI_BANK_MENU,
    ROTI_BANK_FAQ,
    IT_TRAINING_MENU,
    IT_REG_NAME,
    IT_REG_CONTACT,
    IT_REG_COURSE,
    IT_REG_CONFIRM,
    IT_REG_EDIT_CHOICE,
    IT_REG_COMPLETE,
}