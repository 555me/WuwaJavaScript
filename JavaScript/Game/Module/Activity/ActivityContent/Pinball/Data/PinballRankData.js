"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.PinballRankData = void 0;
const MultiTextLang_1 = require("../../../../../../Core/Define/ConfigQuery/MultiTextLang");
ConfigManager_1 = require("../../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../../Manager/ModelManager");
class PinballRankData
{

    constructor(t)
    {

        this.Ranking = 0;
        this.Name = "";
        this.TowerLevel = 0;
        this.CostTime = 0;
        this.HasData = !1;
        this.DisplayThreshold = 0;
        this.Formation = [];
        this.IsMyRank = !1;
        this.IsMyRank = t
    }
    static IsValidServerRankData(t)
    {

        return !!t && 0 < t.cPC
    }
    SetDataByConfig(t)
    {

        t = ConfigManager_1.ConfigManager.PinballConfig?.GetPinballRankConfigByTower(t);
        if (t)
        {

            this.TowerLevel = t.Tower || 0;
            this.CostTime = t.PassTime || 0;
            this.DisplayThreshold = t.DisplayThreshold || 0;
            this.Name = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(t.PlayerName) || t.PlayerName || "";
            this.Formation = [];
            for (const e of t.RoleList || [])
            {

                var a = e.split(":");
                2 <= a.length && this.Formation.push(
                {

                    RoleId: parseInt(a[0]) || 0,
                    Level: parseInt(a[1]) || 0
                })
            }
            this.HasData = !0
        }
    }
    SetDataByServerInfo(t)
    {

        PinballRankData.IsValidServerRankData(t) && (this.Name = (t = t).H8n; this.TowerLevel = t.cPC; this.CostTime = t.fAs, t.ajn && Array.isArray(t.ajn) && (this.Formation = t.ajn.map(t => (
        {

            RoleId: t.v9n || 0,
            Level: t.Ebs || 0
        }))); this.HasData = !0)
    }
    SetMyRankData(t)
    {

        PinballRankData.IsValidServerRankData(t) ? this.SetDataByServerInfo(t) : (this.Name = ModelManager_1.ModelManager.FunctionModel.GetPlayerName(); this.TowerLevel = 0; this.CostTime = 0; this.Formation = []; this.HasData = !1)
    }
}
exports.PinballRankData = PinballRankData;
//# sourceMappingURL=PinballRankData.js.map
