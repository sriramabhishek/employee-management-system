export const validateName = (name) => {
    if (typeof name !== "string" || name.trim() === "") {
        throw new Error("Employee name is required .");
        
    }

    return true;
};

//salary validation
export const validateSalary = (salary) =>{
    
    if(typeof salary !== "number" || !Number.isFinite(salary)) {
        throw new Error("Salary must be a number");
    }
    else if(salary <= 0){
        throw new Error("Salary must be greater than zero");
    }
    
    return true;
        
    
}



// Email validation
export const validateEmail = (email) => {
    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (typeof email !== "string" || !pattern.test(email.trim())) {
        throw new Error("Invalid email address");
    }

    return true;
};


// Phone validation (Indian mobile number)
export const validatePhone = (phone) => {
    const pattern = /^[6-9]\d{9}$/;

    if (typeof phone !== "string" || !pattern.test(phone)) {
        throw new Error("Invalid phone number");
    }

    return true;
};

// Employee ID validation
export const validateId = (id) => {
    if (!Number.isInteger(id) || id <= 0) {
        throw new Error("Employee ID must be a positive integer");
    }

    return true;
}

export const validateDate = (date) => {
    if (
        typeof date !== "string" ||
        !/^\d{4}-\d{2}-\d{2}$/.test(date)
    ) {
        throw new Error("Date must use YYYY-MM-DD format");
    }

    const parsed = new Date(`${date}T00:00:00.000Z`);

    if (
        Number.isNaN(parsed.getTime()) ||
        parsed.toISOString().slice(0, 10) !== date
    ) {
        throw new Error("Invalid calendar date");
    }

    return true;
};

//employee joining date and date of birth validation
export const validateEmployeeDates = (dob, joiningDate) => {

    validateDate(dob);
    validateDate(joiningDate);

    const birth = new Date(`${dob}T00:00:00.000Z`);
    const joining = new Date(`${joiningDate}T00:00:00.000Z`);

    const today = new Date();
    today.setUTCHours(0, 0, 0, 0);

    if (birth > today) {
        throw new Error("Date of birth cannot be in the future");
    }

    if (joining > today) {
        throw new Error("Date of joining cannot be in the future");
    }

    let age = joining.getUTCFullYear() - birth.getUTCFullYear();

    const monthDifference =
        joining.getUTCMonth() - birth.getUTCMonth();

    if (
        monthDifference < 0 ||
        (monthDifference === 0 &&
         joining.getUTCDate() < birth.getUTCDate())
    ) {
        age--;
    }

    if (age < 18) {
        throw new Error("Employee must be at least 18 years old on joining date");
    }

    return true;
};








