"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlLoadingView = void 0;
const UE = require("ue");
AudioSystem_1 = require("../../../../../../../Core/Audio/AudioSystem");
Log_1 = require("../../../../../../../Core/Common/Log");
DangoTrashTalkById_1 = require("../../../../../../../Core/Define/ConfigQuery/DangoTrashTalkById");
MathUtils_1 = require("../../../../../../../Core/Utils/MathUtils");
ConfigManager_1 = require("../../../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../../../Manager/ModelManager");
UiViewBase_1 = require("../../../../../../Ui/Base/UiViewBase");
LguiUtil_1 = require("../../../../../Util/LguiUtil");
ActivityControllerHolder_1 = require("../../../../ActivityControllerHolder");
DangoBrawlDefine_1 = require("../../DangoBrawlDefine");
DangoBrawlActorComponent_1 = require("../../Entity/Component/DangoBrawlActorComponent");
class DangoBrawlLoadingView extends UiViewBase_1.UiViewBase
{
    constructor(i)
    {
        super(i);
        this.$3S = "";
        this.W3S = "";
        this.K3S = "";
        this.Q3S = "";
        this.AIf = (i, e) =>
        {
            "TrashTalkSelf" === e ? this.X3S(!0; this.K3S) : "TrashTalkOpponent" === e && this.X3S(!1; this.Q3S)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIText], [1, UE.UIText], [2, UE.UIText], [3, UE.UIText], [4, UE.UITexture], [5, UE.UIText], [6, UE.UITexture], [7, UE.UIText], [8, UE.UIItem]]
    }
    async OnBeforeStartAsync()
    {
        this.RootActor?.OnSequencePlayEvent.Bind(this.AIf), await Promise.resolve()
    }
    OnStart()
    {
        this.nOe()
    }
    OnBeforeDestroy()
    {
        this.RootActor?.OnSequencePlayEvent.Unbind()
    }
    X3S(i, e)
    {
        e && void 0 !== (i = ModelManager_1.ModelManager.DangoBrawlModel?.GetBattleManager()?.GetEntity(i)?.GetComponent(DangoBrawlActorComponent_1.DangoBrawlActorComponent)?.SpawnedActor) && i.IsValid() && AudioSystem_1.AudioSystem.PostEvent(e, i)
    }
    OnFinishShow()
    {
        this.Y3S()
    }
    nOe()
    {
        var i;
        e = ActivityControllerHolder_1.ActivityControllerHolder.ActivityDangoBrawlController.MyActivityData;
        a = e?.InstBase;
        void 0 !== a && void 0 !== (i = ModelManager_1.ModelManager.DangoBrawlModel?.GetBattleManager()) && (a = a.e8n; e = e?.GetOutGameData()?.GetLevelData(a); a = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetChallengeConfigById(a); e = (e?.Mode ?? DangoBrawlDefine_1.EDangoBrawlLevelMode.Normal) === DangoBrawlDefine_1.EDangoBrawlLevelMode.Normal ? DangoBrawlDefine_1.EDangoBrawlTextKey.LevelModeNormal : DangoBrawlDefine_1.EDangoBrawlTextKey.LevelModeAdventure, LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), e), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), a?.Name ?? ""), void 0 !== (e = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetRoleConfigById(i.GetDangoId(!0))) && (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(5), e.Name); a = e.TrashTalkIdList, [this.$3S;
this.K3S] = this.z3S(a); this.J3S(e.OccupationId, 4)), void 0 !== (a = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetOpponentConfigById(i.GetDangoId(!1))) && (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(7), a.Name); e = a.TrashTalkIdList, [this.W3S;
this.Q3S] = this.z3S(e); this.J3S(a.OccupationId, 6)), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2); this.$3S), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(3); this.W3S))
    }
    J3S(i, e)
    {
        i = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetOccupationConfigById(i);
        void 0 !== i && this.SetTextureByPath(i.Icon; this.GetTexture(e))
    }
    z3S(i)
    {
        var e;
        return void 0 === i || 0 === i.length || void 0 === (i = MathUtils_1.MathUtils.GetRandomItem(i)) ? ["", ""] : void 0 === (e = DangoTrashTalkById_1.configDangoTrashTalkById.GetConfig(i)) ? (Log_1.Log.CheckError() && Log_1.Log.Error("DangoBrawl", 109, "[LoadingTrashTalk] ConfigDangoTrashTalk 不存在", ["talkId", i]), ["", ""]) : [e.Textkey, e.AudioEvent]
    }
    async Y3S()
    {
        await (ModelManager_1.ModelManager.DangoBrawlModel?.GetBattleManager()).GetBattleFsm().ChangeState(DangoBrawlDefine_1.EDangoBrawlFsmState.FightingState);
        this.CloseMe()
    }
}
exports.DangoBrawlLoadingView = DangoBrawlLoadingView;
//# sourceMappingURL=DangoBrawlLoadingView.js.map
