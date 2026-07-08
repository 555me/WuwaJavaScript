"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.babelTowerTextKey = exports.BabelTowerInstanceData = exports.babelTowerRankOutlineColors = exports.babelTowerRankDecoPath = exports.BABEL_TOWER_TEAM_ROLE_SLOT_COUNT = exports.BABEL_TOWER_SETTLEMENT_DETERM_LINE_COUNT = void 0;
exports.BABEL_TOWER_SETTLEMENT_DETERM_LINE_COUNT = 4;
exports.BABEL_TOWER_TEAM_ROLE_SLOT_COUNT = 3;
exports.babelTowerRankDecoPath = ["", "T_RankDeco1", "T_RankDeco2", "T_RankDeco3"];
exports.babelTowerRankOutlineColors = {
    Rank1: "#cb9c38",
    Rank2: "#727794",
    Rank3: "#8b7368",
    RankDefault: "#696969"
};
class BabelTowerInstanceData
{
    constructor()
    {
        this.LevelId = 0;
        this.CurStarNum = 0;
        this.UseReviveCount = 0;
        this.RoleCd = 0;
        this.BuffSelection = void 0;
        this.DeTermIdList = void 0;
        this.TraceId = ""
    }
}
exports.BabelTowerInstanceData = BabelTowerInstanceData;
exports.babelTowerTextKey = {
    RoleList: "GhostShipRoleList_Text",
    UseTeam: "GhostShipPreTeam_Text"
};
//# sourceMappingURL=BabelTowerDefine.js.map
