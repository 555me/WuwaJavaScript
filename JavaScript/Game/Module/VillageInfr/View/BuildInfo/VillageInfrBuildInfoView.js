"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.VillageInfrBuildInfoView = void 0;
const UE = require("ue"),
    CommonParamById_1 = require("../../../../../Core/Define/ConfigCommon/CommonParamById"),
    Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    UiViewBase_1 = require("../../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../../Ui/Common/PopupCaptionItem"),
    SkipTaskManager_1 = require("../../../SkipInterface/SkipTaskManager"),
    VillageInfrController_1 = require("../../VillageInfrController"),
    VillageInfrBuildPanel_1 = require("./VillageInfrBuildPanel");
class VillageInfrBuildInfoView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.r_u = 0, this.tJl = 0, this.Qyi = new PopupCaptionItem_1.PopupCaptionItem, this.zGC = new VillageInfrBuildPanel_1.VillageInfrBuildPanel, this.JGC = new ChatItem, this.ZGC = void 0, this.CEf = void 0, this.eFC = () => {
            this.tFC(), this.JGC.SetUiActive(!1)
        }, this.iFC = () => {
            this.CEf?.(), this.CloseMe()
        }, this._5e = () => {
            this.CEf?.(), this.CloseMe()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIItem],
            [2, UE.UIButtonComponent],
            [3, UE.UIItem],
            [4, UE.UIVerticalLayout],
            [5, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.iFC],
            [2, this._5e]
        ]
    }
    async OnBeforeStartAsync() {
        this.tPf(), await Promise.all([this.e7a(), this.rFC(), this.oFC()])
    }
    tPf() {
        var e = this.OpenParam;
        this.tJl = e.SelectType, this.r_u = e.SelectId, this.CEf = e.CloseCb
    }
    async e7a() {
        await this.Qyi.CreateThenShowByActorAsync(this.GetItem(1).GetOwner());
        let e = [];
        e = 1 === this.tJl ? [...ConfigManager_1.ConfigManager.VillageInfrConfig.GetInfrTreeBuild(this.r_u)?.Requirement.keys() ?? []] : [...ConfigManager_1.ConfigManager.VillageInfrConfig.GetInfrLevel(this.r_u)?.Requirement.keys() ?? []], await this.Qyi.SetCurrencyItemList(e), this.Qyi.SetCloseCallBack(() => {
            this.CloseMe()
        })
    }
    async rFC() {
        await this.zGC.CreateThenShowByActorAsync(this.GetItem(3).GetOwner(), this.OpenParam)
    }
    async oFC() {
        await this.JGC.CreateThenShowByActorAsync(this.GetItem(5).GetOwner())
    }
    OnStart() {
        this.nFC(), this.sFC()
    }
    nFC() {
        const i = ModelManager_1.ModelManager.VillageInfrModel;
        this.zGC.SetBottomBtnClickCb(() => {
            var e;
            1 === this.tJl ? (e = ConfigManager_1.ConfigManager.VillageInfrConfig.GetInfrTreeBuild(this.r_u), i.GetTreeIsUnlock(this.r_u) ? (i.GetCanTreeLevelUp(this.r_u) || VillageInfrController_1.VillageInfrController.RequestInfrV2ManualSwitchTraceTree(this.r_u), SkipTaskManager_1.SkipTaskManager.RunByConfigId(e.JumpId)) : SkipTaskManager_1.SkipTaskManager.RunByConfigId(e.LockJumpId)) : SkipTaskManager_1.SkipTaskManager.RunByConfigId(CommonParamById_1.configCommonParamById.GetIntConfig("VillageInfrLevelAccessPath"))
        })
    }
    sFC() {
        if (void 0 !== this.ZGC) this.tFC();
        else {
            this.ZGC = TimerSystem_1.GameplayTimerSystem.Delay(this.eFC, CommonParamById_1.configCommonParamById.GetIntConfig("VillageInfrMsgShowTimeInterval"), void 0, void 0);
            var i = ConfigManager_1.ConfigManager.VillageInfrConfig.GetPopupMsgAll();
            const t = this.aFC();
            let e = [];
            (e = 1 === this.tJl ? i.filter(e => e.Type === t && e.TreeId === this.r_u) : i.filter(e => e.Type === t)).length <= 0 ? (this.tFC(), this.JGC.SetUiActive(!1)) : (this.JGC.SetUiActive(!0), i = e[Math.floor(Math.random() * e.length)], this.JGC.Refresh({
                HeadTexture: i.HeadTexturePath,
                Chat: i.Text
            }))
        }
    }
    OnBeforeDestroy() {
        this.tFC()
    }
    tFC() {
        void 0 !== this.ZGC && (TimerSystem_1.GameplayTimerSystem.Remove(this.ZGC), this.ZGC = void 0)
    }
    aFC() {
        var e, i = ModelManager_1.ModelManager.VillageInfrModel;
        return 1 === this.tJl ? (e = i.GetTreeData(this.r_u))?.Status === Protocol_1.Aki.Protocol.DGC.Proto_InfrV2StatusLock ? 1 : e?.Status === Protocol_1.Aki.Protocol.DGC.Proto_InfrV2StatusProgress ? i.GetCanTreeLevelUp(this.r_u) ? 3 : 2 : e?.Status === Protocol_1.Aki.Protocol.DGC.Proto_InfrV2StatusComplete ? 4 : 1 : i.GetVillageLevel() >= ConfigManager_1.ConfigManager.VillageInfrConfig.GetInfrMaxLevel() ? 7 : i.GetCanVillageLevelUp() ? 6 : 5
    }
    SetCloseCallBack(e) {
        this.CEf = e
    }
}
exports.VillageInfrBuildInfoView = VillageInfrBuildInfoView;
class ChatItem extends UiPanelBase_1.UiPanelBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UIText]
        ]
    }
    Refresh(e) {
        this.SetTextureByPath(e.HeadTexture, this.GetTexture(0)), this.GetText(1).ShowTextNew(e.Chat)
    }
}
//# sourceMappingURL=VillageInfrBuildInfoView.js.map