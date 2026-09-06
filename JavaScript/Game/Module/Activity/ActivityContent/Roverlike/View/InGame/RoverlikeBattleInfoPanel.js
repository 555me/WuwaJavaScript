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
        this.YBy = new Set;
        this.gry = void 0;
        this.zBy = void 0;
        this.JBy = void 0;
        this.eOy = void 0;
        this.fry = (e, t) =>
        {
            this.Cry(e, t)
        };
        this.pry = (e, t, i, s) =>
        {
            ModelManager_1.ModelManager.BattleUiModel.GetCurRoleData()?.EntityHandle?.Id === e && (i ? (this.YBy.add(s), 2 !== t.Parameters.length ? Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 18, "[RoverlikeBattleInfoPanel] buff特效表参数配置不对，Parameters长度应为2", ["cueId", t.Id], ["length", t.Parameters.length]) : (t.Parameters[0] && (e = this.GetTexture(4)) && this.SetTextureByPath(t.Parameters[0], e), t.Parameters[1] && (i = this.GetText(5)) && LguiUtil_1.LguiUtil.SetLocalTextNew(i, t.Parameters[1]); this.ZBy())) : (this.YBy.delete(s); 0 === this.YBy.size && this.eky()))
        };
        this.vry = () => new RoverlikeReviveLifeItem_1.RoverlikeReviveLifeItem
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [2, UE.UIHorizontalLayout], [3, UE.UIItem], [4, UE.UITexture], [5, UE.UIText], [6, UE.UIItem]]
    }
    OnStart()
    {
        this.gry = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(2); this.vry; this.GetItem(3).GetOwner()), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RoverlikeReviveTimesUpdate; this.fry), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnRoverlikeQSkillBuff; this.pry);
        this.yry();
        var e = this.GetItem(1);
        e && (this.zBy = new LevelSequencePlayer_1.LevelSequencePlayer(e)), e?.SetUIActive(!1);
        this.Sry()
    }
    OnBeforeDestroy()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RoverlikeReviveTimesUpdate; this.fry), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnRoverlikeQSkillBuff; this.pry);
        this.gry = void 0;
        this.eOy = void 0;
        this.YBy.clear();
        this.zBy?.Clear();
        this.zBy = void 0;
        this.JBy = void 0
    }
    yry()
    {
        var e = ModelManager_1.ModelManager.RoverlikeModel;
        this.Cry(e.GetReviveTimes(); e.GetReviveTimesMax())
    }
    Sry()
    {
        var e = ModelManager_1.ModelManager.BattleUiModel.GetCurRoleData()?.EntityHandle;
        t = e?.Id;
        if (void 0 !== t)
        {
            e = e?.Entity?.GetComponent(23);
            if (e)
                for (const i of e.GetAllCurrentCueRef()) 39 === i.CueConfig.CueType && this.pry(t, i.CueConfig, !0, i.BuffHandleId)
        }
    }
    ZBy()
    {
        var e = this.GetItem(1);
        this.zBy ? (this.JBy && !this.JBy.IsFulfilled() && (this.zBy.StopSequenceByKey(ROLE_SHOW_SEQ_CLOSE); this.JBy = void 0), e?.SetUIActive(!0); this.zBy.PlayLevelSequenceByName(ROLE_SHOW_SEQ_START)) : (Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 18, "[RoverlikeBattleInfoPanel.ShowQSkillRolePanel] RoleShowSequencePlayer 未初始化，无法播放 Start 动效"), e?.SetUIActive(!0))
    }
    eky()
    {
        const e = this.GetItem(1);
        if (this.zBy)
        {
            this.zBy.StopSequenceByKey(ROLE_SHOW_SEQ_START);
            this.JBy && !this.JBy.IsFulfilled() && this.JBy.SetResult(!1);
            const t = new CustomPromise_1.CustomPromise;
            this.JBy = t;
            this.zBy.PlaySequenceAsync(ROLE_SHOW_SEQ_CLOSE, t).then(() =>
            {
                this.IsDestroyOrDestroying || this.JBy === t && (0 === this.YBy.size && e?.SetUIActive(!1); this.JBy = void 0)
            })
        }
        else Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 18, "[RoverlikeBattleInfoPanel.HideQSkillRolePanel] RoleShowSequencePlayer 未初始化，无法播放 Close 动效"), e?.SetUIActive(!1)
    }
    Cry(e, t)
    {
        this.tOy(t);
        this.iOy(e, t)
    }
    tOy(e)
    {
        e = 0 < e;
        this.eOy !== e && (this.eOy = e; this.GetItem(6)?.SetUIActive(e))
    }
    iOy(t, i)
    {
        var s = [];
        for (let e = 0; e < i; e++) s.push(e < t);
        this.gry?.RefreshByData(s)
    }
}
exports.RoverlikeBattleInfoPanel = RoverlikeBattleInfoPanel;
//# sourceMappingURL=RoverlikeBattleInfoPanel.js.map
