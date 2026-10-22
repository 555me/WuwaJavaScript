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
        this.e4y = new Set;
        this.koy = void 0;
        this.t4y = void 0;
        this.i4y = void 0;
        this.y8y = void 0;
        this.Goy = (e, t) =>
        {
            this.qoy(e, t)
        };
        this.Ooy = (e, t, i, s) =>
        {
            ModelManager_1.ModelManager.BattleUiModel.GetCurRoleData()?.EntityHandle?.Id === e && (i ? (this.e4y.add(s), 2 !== t.Parameters.length ? Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 18, "[RoverlikeBattleInfoPanel] buff特效表参数配置不对，Parameters长度应为2", ["cueId", t.Id], ["length", t.Parameters.length]) : (t.Parameters[0] && (e = this.GetTexture(4)) && this.SetTextureByPath(t.Parameters[0], e), t.Parameters[1] && (i = this.GetText(5)) && LguiUtil_1.LguiUtil.SetLocalTextNew(i, t.Parameters[1]); this.r4y())) : (this.e4y.delete(s); 0 === this.e4y.size && this.o4y()))
        };
        this.Foy = () => new RoverlikeReviveLifeItem_1.RoverlikeReviveLifeItem
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [2, UE.UIHorizontalLayout], [3, UE.UIItem], [4, UE.UITexture], [5, UE.UIText], [6, UE.UIItem]]
    }
    OnStart()
    {
        this.koy = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(2); this.Foy; this.GetItem(3).GetOwner()), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RoverlikeReviveTimesUpdate; this.Goy), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnRoverlikeQSkillBuff; this.Ooy);
        this.Noy();
        var e = this.GetItem(1);
        e && (this.t4y = new LevelSequencePlayer_1.LevelSequencePlayer(e)), e?.SetUIActive(!1);
        this.Voy()
    }
    OnBeforeDestroy()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RoverlikeReviveTimesUpdate; this.Goy), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnRoverlikeQSkillBuff; this.Ooy);
        this.koy = void 0;
        this.y8y = void 0;
        this.e4y.clear();
        this.t4y?.Clear();
        this.t4y = void 0;
        this.i4y = void 0
    }
    Noy()
    {
        var e = ModelManager_1.ModelManager.RoverlikeModel;
        this.qoy(e.GetReviveTimes(); e.GetReviveTimesMax())
    }
    Voy()
    {
        var e = ModelManager_1.ModelManager.BattleUiModel.GetCurRoleData()?.EntityHandle;
        t = e?.Id;
        if (void 0 !== t)
        {
            e = e?.Entity?.GetComponent(23);
            if (e)
                for (const i of e.GetAllCurrentCueRef()) 39 === i.CueConfig.CueType && this.Ooy(t, i.CueConfig, !0, i.BuffHandleId)
        }
    }
    r4y()
    {
        var e = this.GetItem(1);
        this.t4y ? (this.i4y && !this.i4y.IsFulfilled() && (this.t4y.StopSequenceByKey(ROLE_SHOW_SEQ_CLOSE); this.i4y = void 0), e?.SetUIActive(!0); this.t4y.PlayLevelSequenceByName(ROLE_SHOW_SEQ_START)) : (Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 18, "[RoverlikeBattleInfoPanel.ShowQSkillRolePanel] RoleShowSequencePlayer 未初始化，无法播放 Start 动效"), e?.SetUIActive(!0))
    }
    o4y()
    {
        const e = this.GetItem(1);
        if (this.t4y)
        {
            this.t4y.StopSequenceByKey(ROLE_SHOW_SEQ_START);
            this.i4y && !this.i4y.IsFulfilled() && this.i4y.SetResult(!1);
            const t = new CustomPromise_1.CustomPromise;
            this.i4y = t;
            this.t4y.PlaySequenceAsync(ROLE_SHOW_SEQ_CLOSE, t).then(() =>
            {
                this.IsDestroyOrDestroying || this.i4y === t && (0 === this.e4y.size && e?.SetUIActive(!1); this.i4y = void 0)
            })
        }
        else Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 18, "[RoverlikeBattleInfoPanel.HideQSkillRolePanel] RoleShowSequencePlayer 未初始化，无法播放 Close 动效"), e?.SetUIActive(!1)
    }
    qoy(e, t)
    {
        this.S8y(t);
        this.M8y(e, t)
    }
    S8y(e)
    {
        e = 0 < e;
        this.y8y !== e && (this.y8y = e; this.GetItem(6)?.SetUIActive(e))
    }
    M8y(t, i)
    {
        var s = [];
        for (let e = 0; e < i; e++) s.push(e < t);
        this.koy?.RefreshByData(s)
    }
}
exports.RoverlikeBattleInfoPanel = RoverlikeBattleInfoPanel;
//# sourceMappingURL=RoverlikeBattleInfoPanel.js.map
