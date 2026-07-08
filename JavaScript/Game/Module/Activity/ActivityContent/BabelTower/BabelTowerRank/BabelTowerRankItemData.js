"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.BabelTowerRankItemData = void 0;
class BabelTowerRankItemData
{
    constructor()
    {
        this.Ranking = 0;
        this.Name = "";
        this.ShowName = !0;
        this.HeadId = 0;
        this.TowerLevel = 0;
        this.PassStar = 0;
        this.PassTime = 0;
        this.RoleIdList = [];
        this.RoleLevelList = [];
        this.IsMyRank = !1;
        this.HasData = !1;
        this.TitleId = 0;
        this.TitleStarLevel = 0;
        this.PlayerId = 0;
        this.ShowRoleList = !1
    }
    CopyFrom(t)
    {
        this.Ranking = t.Ranking;
        this.Name = t.Name;
        this.ShowName = t.ShowName;
        this.HeadId = t.HeadId;
        this.TowerLevel = t.TowerLevel;
        this.PassStar = t.PassStar;
        this.PassTime = t.PassTime;
        this.RoleIdList = [...t.RoleIdList];
        this.RoleLevelList = [...t.RoleLevelList];
        this.IsMyRank = t.IsMyRank;
        this.HasData = t.HasData;
        this.TitleId = t.TitleId;
        this.TitleStarLevel = t.TitleStarLevel;
        this.PlayerId = t.PlayerId;
        this.ShowRoleList = t.ShowRoleList
    }
}
exports.BabelTowerRankItemData = BabelTowerRankItemData;
//# sourceMappingURL=BabelTowerRankItemData.js.map
