"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LordGymFirstBossSelectView = void 0;
const ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
UiManager_1 = require("../../../Ui/UiManager");
ConfirmBoxDefine_1 = require("../../ConfirmBox/ConfirmBoxDefine");
UiSceneManager_1 = require("../../UiComponent/UiSceneManager");
LordGymLordEntranceSelectView_1 = require("./LordGymLordEntranceSelectView");
class LordGymFirstBossSelectView extends LordGymLordEntranceSelectView_1.LordGymLordEntranceSelectView
{
    constructor()
    {
        super(...arguments);
        this.ConfirmTextId = "PrefabTextItem_1.0LordChooseBoss_Text"
    }
    async OnBeforeStartAsync()
    {
        await super.OnBeforeStartAsync();
        this.CaptionItem?.SetTitleByTextIdAndArgNew("BossEn1.0_title"), UiSceneManager_1.UiSceneManager.HasLordSkeletalHandle() || UiSceneManager_1.UiSceneManager.InitLordSkeletalHandle(), await this.InitSelectAsync()
    }
    OnStart()
    {
        this.CMv()
    }
    OnHandleLoadScene()
    {
        UiSceneManager_1.UiSceneManager.HasLordSkeletalHandle() ? ControllerHolder_1.ControllerHolder.LordGymController.CreateLordModelByEntranceId() : (UiSceneManager_1.UiSceneManager.InitLordSkeletalHandle(), ControllerHolder_1.ControllerHolder.LordGymController.CreateLordModelByEntranceId(), ControllerHolder_1.ControllerHolder.LordGymController.LoadLordModelByEntranceId(this.SelectedEntranceId))
    }
    async OnHandlePostLoadSceneAsync(e)
    {
        return e && ModelManager_1.ModelManager.LordGymModel.EnterLordGymFirstBossScene(), Promise.resolve()
    }
    async OnHandlePreReleaseSceneAsync(e)
    {
        return e && ModelManager_1.ModelManager.LordGymModel.ExitLordGymFirstBossScene(), Promise.resolve()
    }
    OnHandleReleaseScene()
    {
        UiSceneManager_1.UiSceneManager.DestroyLordSkeletalHandle()
    }
    OpenSelectView()
    {
        ModelManager_1.ModelManager.LordGymModel.EntranceEntityId = this.SelectedEntranceId;
        var e = {
            LordEntranceSetId: this.EntranceSetId,
            LordEntranceId: this.SelectedEntranceId,
            IsPlaySpecialSequence: !1
        };
        UiManager_1.UiManager.OpenView("LordGymFirstDifficultySelectView", e)
    }
    async InitSelectAsync()
    {
        let e = 0;
        var r = ModelManager_1.ModelManager.LordGymModel.EntranceEntityId;
        n = (0 < r && this.LordEntranceList && 0 <= (r = this.LordEntranceList.indexOf(r)) && (e = r), await this.SelectLordEntranceByIndexAsync(e); this.ScrollEntranceIntoView(e); this.RefreshLordGymCurrency(), ModelManager_1.ModelManager.LordGymModel);
        for (const o of this.LordEntranceList) n.RecordNewLordGymEntrance(o)
    }
    async SelectLordEntranceByIndexAsync(e)
    {
        this.LordEntranceScrollView?.GetGenericLayout()?.SelectGridProxy(e);
        this.SelectedEntranceId = this.LordEntranceList[e], await ControllerHolder_1.ControllerHolder.LordGymController.LoadLordModelByEntranceId(this.SelectedEntranceId, !1)
    }
    CMv()
    {
        this.UiBehaviourHomeBtn?.AddExtraAsyncCallback(async () =>
        {
            ControllerHolder_1.ControllerHolder.LordGymController.IsInLordGymDungeon() && await ControllerHolder_1.ControllerHolder.InstanceDungeonEntranceController.LeaveInstanceDungeon()
        })
    }
    OnCloseBtnClick()
    {
        var e;
        ControllerHolder_1.ControllerHolder.LordGymController.IsInLordGymDungeon() ? ((e = new ConfirmBoxDefine_1.ConfirmBoxDataNew(534)).IsEscViewTriggerCallBack = !1, e.FunctionMap.set(2, () =>
        {
            ControllerHolder_1.ControllerHolder.InstanceDungeonEntranceController.LeaveInstanceDungeon().finally(() =>
            {
                this.CloseMe()
            })
        }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(e)) : this.CloseMe()
    }
}
exports.LordGymFirstBossSelectView = LordGymFirstBossSelectView;
//# sourceMappingURL=LordGymFirstBossSelectView.js.map
