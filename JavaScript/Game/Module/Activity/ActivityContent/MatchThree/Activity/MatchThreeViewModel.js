"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MatchThreeInfoItemData = exports.MatchThreePopupInfoViewParams = exports.MatchThreeRoleSelectViewParams = exports.MatchThreeLevelDetailViewModel = void 0;
class MatchThreeLevelDetailViewModel
{
    constructor()
    {
        this.ChapterData = void 0;
        this.DifficultyIndex = 0;
        this.SelectedRoleId = 0
    }
    get CurrentLevelId()
    {
        return 0 === this.ChapterData.LevelIds.length ? 0 : this.DifficultyIndex < 0 || this.DifficultyIndex >= this.ChapterData.LevelIds.length ? this.ChapterData.PrimaryLevelId : this.ChapterData.LevelIds[this.DifficultyIndex]
    }
}
exports.MatchThreeLevelDetailViewModel = MatchThreeLevelDetailViewModel;
class MatchThreeRoleSelectViewParams
{
    constructor()
    {
        this.Mode = 0;
        this.ViewModel = void 0;
        this.OnRoleSelected = void 0;
        this.FocusRoleId = 0;
        this.OnClosed = void 0
    }
}
exports.MatchThreeRoleSelectViewParams = MatchThreeRoleSelectViewParams;
class MatchThreePopupInfoViewParams
{
    constructor()
    {
        this.TileList = [];
        this.EnvList = [];
        this.FocusTileIndex = -1;
        this.FocusEnvIndex = -1
    }
    get HasTile()
    {
        return 0 < this.TileList.length
    }
    get HasEnv()
    {
        return 0 < this.EnvList.length
    }
    get HasAny()
    {
        return this.HasTile || this.HasEnv
    }
    get HasFocus()
    {
        return 0 <= this.FocusTileIndex || 0 <= this.FocusEnvIndex
    }
}
exports.MatchThreePopupInfoViewParams = MatchThreePopupInfoViewParams;
class MatchThreeInfoItemData
{
    constructor()
    {
        this.Id = 0;
        this.SortId = 0;
        this.Name = "";
        this.Desc = "";
        this.AddDesc = "";
        this.IconPath = ""
    }
}
exports.MatchThreeInfoItemData = MatchThreeInfoItemData;
//# sourceMappingURL=MatchThreeViewModel.js.map
