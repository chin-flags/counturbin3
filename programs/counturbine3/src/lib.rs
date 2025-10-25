use anchor_lang::prelude::*;

declare_id!("4wnU5LvtaafkzV9MxbaEufchQae7ds1RUyKZBGiGsB8G");

#[program]
pub mod counturbin3 {
    use super::*;

    pub fn initialize_scorecard(ctx: Context<InitializeScorecard>) -> Result<()> {
        let scorecard = &mut ctx.accounts.scorecard;
        scorecard.player = ctx.accounts.player.key();
        scorecard.wins = 0;
        msg!("Scorecard created");
        Ok(())
    }

    pub fn record_win(ctx: Context<RecordWin>) -> Result<()> {
        let scorecard = &mut ctx.accounts.scorecard;
        scorecard.player = ctx.accounts.player.key();

        scorecard.wins += 1;
        msg!("Win recorded! Current wins: {}", scorecard.wins);
        Ok(())
    }
}

#[derive(Accounts)]
pub struct InitializeScorecard<'info> {
    /// The sponsor wallet that pays for account creation and authorizes
    #[account(mut)]
    pub sponsor: Signer<'info>,

    /// CHECK: sponser pays the fees
    pub player: UncheckedAccount<'info>,

    #[account(
        init,
        payer = sponsor,
        space = 8 + 32 + 8, // discriminator + player pubkey + wins
        seeds = [b"scorecard", player.key().as_ref()],
        bump
    )]
    pub scorecard: Account<'info, Scorecard>,

    pub system_program: Program<'info, System>,
}

#[derive(Accounts)]
pub struct RecordWin<'info> {
    #[account(mut)]
    pub sponsor: Signer<'info>,

     /// CHECK: sponser pays the fees
    pub player: UncheckedAccount<'info>,

    #[account(
        mut,
        seeds = [b"scorecard", player.key().as_ref()],
        bump,
    )]
    pub scorecard: Account<'info, Scorecard>,
}

#[error_code]
pub enum ErrorCode {
    #[msg("Player pubkey doesn't match scorecard")]
    InvalidPlayer,
}

#[account]
#[derive(Default)]
pub struct Scorecard {
    pub player: Pubkey,
    pub wins: u64,
}
