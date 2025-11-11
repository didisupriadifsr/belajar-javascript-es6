export class Validator {
    constructor(minScore=60, maxScore=100) {
        this.minScore = minScore;
        this.maxScore = maxScore;
    }

    isValidScore = () => {
        return score >= this.minScore && score <= this.maxScore;
    }

    getValidationDetail = (score) => {
        return {
            score,
            isValid: this.isValidScore(score),
            minScore: this.minScore,
            maxScore: this.maxScore,
            message: this.isValidScore(score) ? "Valid Score" : "Invalid Score"
        }
        
    }
}