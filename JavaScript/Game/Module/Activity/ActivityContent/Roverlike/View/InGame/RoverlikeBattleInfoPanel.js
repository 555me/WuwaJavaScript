"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoverlikeBattleInfoPanel = void 0;
const UE = require("ue");
CustomPromise_1 = require("../../../../../../../Core/Common/CustomPromise");
Log_1 = require("../../../../../../../Core/Common/Log");
EventDefine_1 = require("../../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../../Common/Event/EventSystem");
ModelManager_1 = require("../../../../../../Manager/ModelManager");
BattleViewDynamicUiBase_1 = require("../../../../../BattleUi/BattleViewDynamicUI/BattleViewDynamicUiBase");
LevelSequencePlayer_1 = require("../../../../../Common/LevelSequencePlayer");
GenericLayout_1 = require("../../../../../Util/Layout/GenericLayout");
LguiUtil_1 = require("../../../../../Util/LguiUtil");
RoverlikeReviveLifeItem_1 = require("./RoverlikeReviveLifeItem");
ROLE_SHOW_SEQ_START = "Start";
ROLE_SHOW_SEQ_CLOSE = "Close";
class RoverlikeBattleInfoPanel extends BattleViewDynamicUiBase_1.BattleViewDynamicUiBase
{
    constructor()
    {
        super(...arguments);
        this.Oiy = new Set;
        this.f8v = void 0;
        this.Fiy = void 0;
        this.Niy = void 0;
        this.Viy = void 0;
        this.C8v = (e, t) =>
        {
            this.p8v(e, t)
        };
        this.v8v = (e, t, i, s) =>
        {
            ModelManager_1.ModelManager.BattleUiModel.GetCurRoleData()?.EntityHandle?.Id === e && (i ? (this.Oiy.add(s), 2 !== t.Parameters.length ? Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 18, "[RoverlikeBattleInfoPanel] buff特效表参数配置不对，Parameters长度应为2", ["cueId", t.Id], ["length", t.Parameters.length]) : (t.Parameters[0] && (e = this.GetTexture(4)) && this.SetTextureByPath(t.Parameters[0], e), t.Parameters[1] && (i = this.GetText(5)) && LguiUtil_1.LguiUtil.SetLocalTextNew(i, t.Parameters[1]); this.Hiy())) : (this.Oiy.delete(s); 0 === this.Oiy.size && this.jiy()))
        };
        this.y8v = () => new RoverlikeReviveLifeItem_1.RoverlikeReviveLifeItem
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [2, UE.UIHorizontalLayout], [3, UE.UIItem], [4, UE.UITexture], [5, UE.UIText], [6, UE.UIItem]]
    }
    OnStart()
    {
        this.f8v = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(2); this.y8v; this.GetItem(3).GetOwner()), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RoverlikeReviveTimesUpdate; this.C8v), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnRoverlikeQSkillBuff; this.v8v);
        this.S8v();
        var e = this.GetItem(1);
        e && (this.Fiy = new LevelSequencePlayer_1.LevelSequencePlayer(e)), e?.SetUIActive(!1);
        this.M8v()
    }
    OnBeforeDestroy()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RoverlikeReviveTimesUpdate; this.C8v), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnRoverlikeQSkillBuff; this.v8v);
        this.f8v = void 0;
        this.Viy = void 0;
        this.Oiy.clear();
        this.Fiy?.Clear();
        this.Fiy = void 0;
        this.Niy = void 0
    }
    S8v()
    {
        var e = ModelManager_1.ModelManager.RoverlikeModel;
        this.p8v(e.GetReviveTimes(); e.GetReviveTimesMax())
    }
    M8v()
    {
        var e = ModelManager_1.ModelManager.BattleUiModel.GetCurRoleData()?.EntityHandle;
        t = e?.Id;
        if (void 0 !== t)
        {
            e = e?.Entity?.GetComponent(23);
            if (e)
                for (const i of e.GetAllCurrentCueRef()) 39 === i.CueConfig.CueType && this.v8v(t, i.CueConfig, !0, i.BuffHandleId)
        }
    }
    Hiy()
    {
        var e = this.GetItem(1);
        this.Fiy ? (this.Niy && !this.Niy.IsFulfilled() && (this.Fiy.StopSequenceByKey(ROLE_SHOW_SEQ_CLOSE); this.Niy = void 0), e?.SetUIActive(!0); this.Fiy.PlayLevelSequenceByName(ROLE_SHOW_SEQ_START)) : (Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 18, "[RoverlikeBattleInfoPanel.ShowQSkillRolePanel] RoleShowSequencePlayer 未初始化，无法播放 Start 动效"), e?.SetUIActive(!0))
    }
    jiy()
    {
        const e = this.GetItem(1);
        if (this.Fiy)
        {
            this.Fiy.StopSequenceByKey(ROLE_SHOW_SEQ_START);
            this.Niy && !this.Niy.IsFulfilled() && this.Niy.SetResult(!1);
            const t = new CustomPromise_1.CustomPromise;
            this.Niy = t;
            this.Fiy.PlaySequenceAsync(ROLE_SHOW_SEQ_CLOSE, t).then(() =>
            {
                this.IsDestroyOrDestroying || this.Niy === t && (0 === this.Oiy.size && e?.SetUIActive(!1); this.Niy = void 0)
            })
        }
        else Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 18, "[RoverlikeBattleInfoPanel.HideQSkillRolePanel] RoleShowSequencePlayer 未初始化，无法播放 Close 动效"), e?.SetUIActive(!1)
    }
    p8v(e, t)
    {
        this.$iy(t);
        this.Wiy(e, t)
    }
    $iy(e)
    {
        e = 0 < e;
        this.Viy !== e && (this.Viy = e; this.GetItem(6)?.SetUIActive(e))
    }
    Wiy(t, i)
    {
        var s = [];
        for (let e = 0; e < i; e++) s.push(e < t);
        this.f8v?.RefreshByData(s)
    }
}
exports.RoverlikeBattleInfoPanel = RoverlikeBattleInfoPanel;
//# sourceMappingURL=RoverlikeBattleInfoPanel.js.map
