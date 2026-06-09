const openModal = (modalId, className) => {
    const modal = document.getElementById(modalId);

    if (modal) {
        modal.classList.add("active");
    }

    if (
        modal.id === "attendanceModal" ||
        modal.id === "resultsModal" ||
        modal.id === "feesModal"
    ) {
        const modalTitle = document.getElementById("classTitle");
        modalTitle.innerText = className;
    }
};

const closeModal = (modalId) => {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove("active");
    }
};

const closeModalWhenClickOutside = (modalId) => {
    const modal = document.getElementById(modalId);
    if (modal) {
        window.addEventListener("click", (e) => {
            if (e.target === modal) {
                modal.classList.remove("active");
            }
        });
    }
};

closeModalWhenClickOutside("teacherModal");
closeModalWhenClickOutside("classModal");
closeModalWhenClickOutside("studentModal");
closeModalWhenClickOutside("attendanceModal");
closeModalWhenClickOutside("resultsModal");
closeModalWhenClickOutside("feesModal");
