"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.FarmGoldScoreItem = void 0;
const UE = require("ue");
ModelManager_1 = require("../../../../Manager/ModelManager");
MissionViewStepTextUtil_1 = require("../MissionView/MissionViewStepTextUtil");
BaseScoreItem_1 = require("./BaseScoreItem");
class FarmGoldScoreItem extends BaseScoreItem_1.BaseScoreItem
{
    constructor()
    {
        super(...arguments);
        this.pWl = !1;
        this.vWl = 0;
        this.yWl = [];
        this.SWl = []
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIArtText], [1, UE.UIText]]
    }
    OnStart()
    {
        super.OnStart();
        this.IWl(this.yWl);
        for (var [e, t] of ModelManager_1.ModelManager.BattleScoreModel.GetScoreMap()) 0 < t && this.IsValidScore(e) && this.OnBattleScoreChanged(e, t)
    }
    IsValidScore(e)
    {
        e = ModelManager_1.ModelManager.BattleScoreModel?.GetScoreConfig(e);
        return !(!e || 0 !== e.Type)
    }
    OnBeforeDestroy()
    {
        super.OnBeforeDestroy()
    }
    OnTick(e)
    {
        this.RefreshTreeBociText();
        this.pWl && (this.TWl(this.vWl; this.yWl); this.bWl(this.vWl; this.yWl); this.pWl = !this.EWl(this.vWl; this.yWl; this.SWl); this.pWl || (this.yWl = this.SWl.slice()); this.IWl(this.yWl))
    }
    IWl(e)
    {
        let t = "";
        for (const s of e) t += s.toString();
        t = "" === t ? "0" : t;
        this.GetArtText(0)?.SetText(t.toString())
    }
    TWl(t, s)
    {
        var i = s.length;
        for (let e = t + 1; e < i; e++) s[e] += 1, 9 < s[e] && (s[e] = 0)
    }
    bWl(e, t)
    {
        let s = e;
        for (; 0 <= s && (t[s] += 1, 9 < t[s]);) t[s] = 0, s--
    }
    EWl(t, s, i)
    {
        for (let e = 0; e <= t; e++)
            if (s[e] !== i[e]) return !1;
        return !0
    }
    MWl(t)
    {
        var s = t.length;
        let i = 0;
        for (let e = 0; e < s; e++) i += t[e] * Math.pow(10, s - e - 1);
        return i
    }
    OnBattleScoreChanged(e, t)
    {
        var s = this.SWl.slice();
        i = t.toString();
        r = i.length;
        0 === r && (this.SWl.length = 0);
        for (let e = this.SWl.length = 0; e < r; e++) this.SWl.push(parseInt(i[e]));
        var h = this.MWl(this.yWl);
        if (this.yWl.length = 0, t < h) this.yWl = this.SWl.slice();
        this.pWl = !1;
        else
        {
            this.yWl = s.slice();
            for (let e = 0; e < r - s.length; e++) this.yWl.unshift(0);
            this.vWl = 0 <= r - 2 ? r - 2 : 0;
            this.pWl = !this.EWl(this.vWl; this.yWl; this.SWl)
        }
        this.IWl(this.yWl)
    }
    RefreshTreeBociText()
    {
        let e = "";
        var t = ModelManager_1.ModelManager.InstanceDungeonModel.GetInstanceDungeonInfo();
        t?.Tree && (t = t.Tree.GetBlackBoard().CreateShowData())?.SubStepInfos && (e = MissionViewStepTextUtil_1.MissionViewStepTextUtil.GetStepTextByConfig(t.Id, t.SubStepInfos[0]));
        this.GetText(1).SetText(e)
    }
}
exports.FarmGoldScoreItem = FarmGoldScoreItem;
//# sourceMappingURL=FarmGoldScoreItem.js.map
