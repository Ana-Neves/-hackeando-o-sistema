export interface MatchingWeights {
  location: number;
  education: number;
  interests: number;
  capitals: number;
}

export interface MatchingResult {
  opportunity: any;
  compatibilityScore: number;
  factors: string[];
}

export class MatchingService {
  // Default weights, can be adjusted or fetched from DB in the future
  private weights: MatchingWeights = {
    location: 30,
    education: 30,
    interests: 20,
    capitals: 20,
  };

  public calculateCompatibility(user: any, opportunity: any): MatchingResult {
    let score = 0;
    const factors: string[] = [];
    const profile = user.profile || {};

    // 1. Location Match (30 points max)
    if (opportunity.isRemote) {
      score += this.weights.location;
      factors.push('Oportunidade Remota');
    } else if (profile.city && opportunity.city && profile.city.toLowerCase() === opportunity.city.toLowerCase()) {
      score += this.weights.location;
      factors.push('Mesma cidade');
    } else if (profile.state && opportunity.state && profile.state.toLowerCase() === opportunity.state.toLowerCase()) {
      // Partial points for same state
      score += this.weights.location * 0.5;
      factors.push('Mesmo estado');
    }

    // 2. Education Match (30 points max)
    // If opportunity has no specific education target, it's open to all (full points)
    if (!opportunity.targetEducation || opportunity.targetEducation.length === 0) {
      score += this.weights.education;
      factors.push('Aberto para todos os níveis de ensino');
    } else if (profile.educationLevel && opportunity.targetEducation.includes(profile.educationLevel)) {
      score += this.weights.education;
      factors.push(`Nível de ensino compatível (${profile.educationLevel})`);
    }

    // 3. Interests Match (20 points max)
    if (opportunity.targetInterests && opportunity.targetInterests.length > 0 && profile.interests && profile.interests.length > 0) {
      const matchedInterests = opportunity.targetInterests.filter((interest: string) =>
        profile.interests.includes(interest)
      );

      if (matchedInterests.length > 0) {
        // Calculate proportion of matched interests vs required interests, up to max weight
        const interestScore = Math.min(
          this.weights.interests,
          (matchedInterests.length / opportunity.targetInterests.length) * this.weights.interests
        );
        score += interestScore;
        factors.push(`Interesse em: ${matchedInterests.join(', ')}`);
      }
    } else if (!opportunity.targetInterests || opportunity.targetInterests.length === 0) {
      // If no specific interests required, give partial generic points or ignore. Let's give partial.
      score += this.weights.interests * 0.5;
    }

    // 4. Capitals Match (20 points max)
    // Check if the opportunity develops a capital the user is currently working on or needs
    if (opportunity.relatedCapitals && opportunity.relatedCapitals.length > 0 && user.capitals) {
      const opportunityCapitalNames = (opportunity as any).relatedCapitals.map((rc: any) => rc.capitalType.name);
      
      if (opportunityCapitalNames.length > 0) {
        score += this.weights.capitals;
        factors.push(`Desenvolve Capital: ${opportunityCapitalNames.join(', ')}`);
      }
    } else {
       // If no capitals specified, it's neutral
       score += this.weights.capitals * 0.5;
    }

    // Normalize score to ensure it is between 0 and 100
    const maxPossibleScore = this.weights.location + this.weights.education + this.weights.interests + this.weights.capitals;
    let percentage = Math.round((score / maxPossibleScore) * 100);
    
    // Safety boundaries
    percentage = Math.max(0, Math.min(100, percentage));

    // Format opportunity related capitals for the response
    const formattedOpportunity = {
      ...opportunity,
      relatedCapitals: opportunity.relatedCapitals ? (opportunity as any).relatedCapitals.map((rc: any) => rc.capitalType.name) : [],
    };

    return {
      opportunity: formattedOpportunity,
      compatibilityScore: percentage,
      factors,
    };
  }

  public getRecommended(user: any, opportunities: any[]): MatchingResult[] {
    const results = opportunities.map((opp) => this.calculateCompatibility(user, opp));
    
    // Sort by highest score descending
    return results.sort((a, b) => b.compatibilityScore - a.compatibilityScore);
  }
}

export const matchingService = new MatchingService();
