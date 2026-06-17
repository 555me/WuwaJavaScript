"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.MotorFightRankData = void 0;
const Log_1 = require("../../../../../../Core/Common/Log");
MultiTextLang_1 = require("../../../../../../Core/Define/ConfigQuery/MultiTextLang");
ConfigManager_1 = require("../../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../../Manager/ModelManager");
ActivityControllerHolder_1 = require("../../../ActivityControllerHolder");
MotorFightItemData_1 = require("./MotorFightItemData");
HIGHEST_QUALITY = 5;
LOWEST_QUALITY = 3;
class MotorFightRankData
{

    constructor(t)
    {

        this.IsMyRank = t;
        this.Name = "";
        this.HasData = !1;
        this.Score = 0;
        this.TexturePath = "";
        this.KillNum = 0;
        this.WaveNum = 0;
        this.BuffGateNum = 0;
        this.DisplayThreshold = 0;
        this.ItemNumMap = new Map;
        this.ItemList = [];
        this.UMc = (t, i) =>
        {

            if (t.Type === i.Type) return t.Quality !== i.Quality ? i.Quality - t.Quality : t.Id - i.Id;
            var e = this.ItemNumMap.get(t.Type);
            r = this.ItemNumMap.get(i.Type);
            if (e.size !== r.size) return r.size - e.size;
            for (let t = HIGHEST_QUALITY; t >= LOWEST_QUALITY; t--)
            {

                var o = e.get(t) ?? 0;
                a = r.get(t) ?? 0;
                if (o !== a) return a - o
            }
            return t.Type - i.Type
        }
    }
    SetDataByConfig(t)
    {

        var i, e;
        r = this.FUu(t.RoleId);
        this.Name = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(r.Name);
        this.TexturePath = r.FormationRoleCard;
        this.Score = t.Score;
        this.WaveNum = t.WaveNum;
        this.KillNum = t.KillNum;
        this.DisplayThreshold = t.DisplayThreshold;
        this.BuffGateNum = t.BuffGateNum;
        for ([i, e] of t.CollectionItem)
        {

            var o = ConfigManager_1.ConfigManager.MotorFightConfig.GetMotorFightItemConfig(i);
            a = new MotorFightItemData_1.MotorFightItemData(o, e);
            a = (this.ItemList.push(a); this.ItemNumMap.get(o.Type) ?? new Map);
            a.set(o.Quality, (a.get(o.Type) ?? 0) + e);
            this.ItemNumMap.set(o.Type, a)
        }
        this.ItemList.sort(this.UMc);
        this.HasData = !0
    }
    SetDataByServerInfo(t)
    {

        if (t && 0 !== t.bgg.Yma)
        {

            this.Name = t.H8n;
            this.Score = t.bgg.Yma;
            this.KillNum = t.bgg.vDd;
            this.WaveNum = t.bgg.Pgg;
            this.BuffGateNum = t.bgg.s4g;
            this.ItemList = [];
            for (const r of t.bgg.bMs)
            {

                var i = ConfigManager_1.ConfigManager.MotorFightConfig.GetMotorFightItemConfig(r.L8n);
                e = new MotorFightItemData_1.MotorFightItemData(i, r.m9n);
                e = (this.ItemList.push(e); this.ItemNumMap.get(i.Type) ?? new Map);
                e.set(i.Quality, (e.get(i.Type) ?? 0) + r.m9n);
                this.ItemNumMap.set(i.Type, e)
            }
            this.ItemList.sort(this.UMc);
            t = ConfigManager_1.ConfigManager.MotorFightConfig.GetMotorFightRoleConfig(t.bgg.Q6n);
            if (t)
            {

                const o = ConfigManager_1.ConfigManager.RoleConfig.GetTrialRoleConfig(t.TrialRole);
                a = this.FUu(o.ParentId);
                this.TexturePath = a.FormationRoleCard;
                this.HasData = !0
            }
        }
        else
        {

            this.Name = ModelManager_1.ModelManager.FunctionModel.GetPlayerName();
            t = ActivityControllerHolder_1.ActivityControllerHolder.MotorFightController.GetMotorFightActivityData().GetMotorFightRoleList()[0].TrialRoleId;
            const o = ConfigManager_1.ConfigManager.RoleConfig.GetTrialRoleConfig(t);
            a = this.FUu(o.ParentId);
            void(this.TexturePath = a.FormationRoleCard)
        }
    }
    FUu(t)
    {

        var i = ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(t);
        if (i) return i;
        Log_1.Log.CheckError() && Log_1.Log.Error("MotorFightActivity", 71, "摩托战斗排行榜角色数据异常", ["roleId", t])
    }
}
exports.MotorFightRankData = MotorFightRankData;
//# sourceMappingURL=MotorFightRankData.js.map
