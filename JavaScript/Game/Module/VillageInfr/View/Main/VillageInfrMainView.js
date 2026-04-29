"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.VillageInfrMainView = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    CommonParamById_1 = require("../../../../../Core/Define/ConfigCommon/CommonParamById"),
    Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    Vector2D_1 = require("../../../../../Core/Utils/Math/Vector2D"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    TimeUtil_1 = require("../../../../Common/TimeUtil"),
    GlobalData_1 = require("../../../../GlobalData"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    RedDotController_1 = require("../../../../RedDot/RedDotController"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    UiViewBase_1 = require("../../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../../Ui/Common/PopupCaptionItem"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer"),
    VillageInfrController_1 = require("../../VillageInfrController"),
    VillageInfrDefine_1 = require("../../VillageInfrDefine");
class VillageInfrMainView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.KO1 = 0, this.tJl = 0, this._FC = [], this.uFC = [2, 3, 4, 5], this.cFC = new Map, this.dFC = new VillageInfrTreeItem, this.Qyi = new PopupCaptionItem_1.PopupCaptionItem, this.Xpt = void 0, this.Hea = void 0, this.W1p = 0, this.FinishId = 0, this.TCa = void 0, this.uGo = void 0, this.IsTween = !1, this.YKg = Vector2D_1.Vector2D.Create(), this.YFo = e => {
            this.GetItem(1).SetAnchorOffset(e)
        }, this.mFC = () => {
            this.gFC(), this.fFC(), this.Ksp()
        }, this.CFC = () => {
            this.eaf()
        }, this.R2e = () => {
            UiManager_1.UiManager.OpenView("VillageInfrTaskMainView")
        }, this.ddp = () => {
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.CloseVillageInfrBuildInfoView)
        }, this.pFC = (i, e) => {
            this.Xpt?.SetSelected(!1), this.KO1 = i, this.tJl = e, this.Xpt = this._FC.find(e => e.Id === i), this.hlp({
                SelectType: this.tJl,
                SelectId: this.KO1,
                IsDelivery: !1,
                CloseCb: this.n$C
            }), this.R7m()
        }, this.vFC = (e, i) => {
            this.Xpt?.SetSelected(!1), this.KO1 = e, this.tJl = i, this.Xpt = this.dFC, this.hlp({
                SelectType: this.tJl,
                SelectId: ModelManager_1.ModelManager.VillageInfrModel.GetVillageLevel(),
                IsDelivery: !1,
                CloseCb: this.n$C
            }), this.R7m()
        }, this.n$C = () => {
            this.Xpt?.SetSelected(!1), this.Xpt = void 0, this.tJl = 0, this.R7m()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UIButtonComponent],
            [8, UE.UIText],
            [9, UE.UIItem],
            [10, UE.UIItem],
            [11, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [7, this.R2e],
            [11, this.ddp]
        ]
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.VillageInfrTreeDataUpdate, this.mFC), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.VillageInfrActivityTaskDataUpdate, this.CFC)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.VillageInfrTreeDataUpdate, this.mFC), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.VillageInfrActivityTaskDataUpdate, this.CFC)
    }
    async OnBeforeStartAsync() {
        this.tPf(), await Promise.all([this.e7a(), this.yFC(), this.SFC(), VillageInfrController_1.VillageInfrController.RequestInfrV2Info()])
    }
    tPf() {
        var e;
        this.OpenParam && (e = this.OpenParam, this.W1p = e?.BuildFinishParam?.SelectType ?? 0, this.FinishId = e?.BuildFinishParam?.SelectId ?? 0)
    }
    async e7a() {
        await this.Qyi.CreateThenShowByActorAsync(this.GetItem(0).GetOwner()), this.Qyi.SetCloseCallBack(() => {
            this.CloseMe()
        }), this.Qyi.SetHelpCallBack(() => {
            var e = ConfigManager_1.ConfigManager.VillageInfrConfig.GetMainHelpId();
            ControllerHolder_1.ControllerHolder.HelpController.OpenHelpById(e)
        })
    }
    async yFC() {
        var e = [];
        for (const t of this.uFC) {
            var i = new VillageInfrTreeItem;
            e.push(i.CreateThenShowByActorAsync(this.GetItem(t).GetOwner())), this._FC.push(i)
        }
        await Promise.all(e)
    }
    async SFC() {
        await this.dFC.CreateThenShowByActorAsync(this.GetItem(6).GetOwner())
    }
    OnStart() {
        this.R7m(), this.lBf(), this.Ksp(), this.bCa(), RedDotController_1.RedDotController.BindRedDot("VillageInfrTask", this.GetItem(9))
    }
    OnBeforeShow() {
        this.gFC(), this.fFC(), this.eaf(), 1 === this.W1p && this._FC.find(e => e.Id === this.FinishId)?.PlayLevelSequenceByName(VillageInfrDefine_1.villageInfrNeedMoveTreeId.includes(this.KO1) ? "GetR" : "GetL")
    }
    lBf() {
        this.Hea = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem)
    }
    Ksp() {
        var e = ConfigManager_1.ConfigManager.VillageInfrConfig.GetInfrTreeBuildAll().every(e => ModelManager_1.ModelManager.VillageInfrModel.GetTreeData(e.Id)?.Status === Protocol_1.Aki.Protocol.DGC.Proto_InfrV2StatusComplete);
        this.GetItem(10).SetUIActive(e)
    }
    OnBeforeDestroy() {
        this.K1p(), RedDotController_1.RedDotController.UnBindRedDot("VillageInfrTask")
    }
    gFC() {
        this.cFC.clear();
        var i = ConfigManager_1.ConfigManager.VillageInfrConfig.GetInfrTreeBuildAll();
        for (let e = 0; e < this._FC.length; e++) {
            var t = this._FC[e],
                s = this.uFC[e];
            this.cFC.set(i[e].Id, s), t.Refresh(i[e].Id, 1, this.OpenParam?.BuildFinishParam), t.SetSelectCb(this.pFC), t.SetOnGetSeqEnd(() => {
                0 !== this.W1p && (UiManager_1.UiManager.OpenView("VillageInfrBuildFinishTipView", this.OpenParam.BuildFinishParam), this.W1p = 0)
            })
        }
    }
    fFC() {
        this.dFC.Refresh(ModelManager_1.ModelManager.VillageInfrModel.GetVillageLevel(), 2), this.dFC.SetSelectCb(this.vFC)
    }
    eaf() {
        var e = ModelManager_1.ModelManager.VillageInfrModel.GetActivityTaskDataList(),
            i = e.filter(e => e.Status === Protocol_1.Aki.Protocol.Bwu.Proto_ConditionTaskTaken).length;
        this.GetText(8).SetText(i + "/" + e.length)
    }
    R7m() {
        var e;
        this.Qyi.SetUiActive(0 === this.tJl), this.GetButton(7)?.RootUIComp.SetUIActive(0 === this.tJl), 0 === this.tJl ? this.Hea?.PlayLevelSequenceByName("Restore") : this.Hea?.PlayLevelSequenceByName("Switch"), 2 === this.tJl || 1 === this.tJl && VillageInfrDefine_1.villageInfrNeedMoveTreeId.includes(this.KO1) ? (e = CommonParamById_1.configCommonParamById.GetIntConfig("VillageInfrMainMoveOffset") ?? 0, this.MoveToTargetPosWithTween(new Vector2D_1.Vector2D(this.YKg.X - e, this.YKg.Y))) : this.MoveToTargetPosWithTween(new Vector2D_1.Vector2D(this.YKg.X, this.YKg.Y))
    }
    bCa() {
        this.uGo = (0, puerts_1.toManualReleaseDelegate)(this.YFo);
        var e = this.GetItem(1).GetAnchorOffset();
        this.YKg.Set(e.X, e.Y)
    }
    K1p() {
        this.xCa(), (0, puerts_1.releaseManualReleaseDelegate)(this.YFo)
    }
    MoveToTargetPosWithTween(e, i = 12) {
        this.IsTween = !0, this.xCa();
        var t = (CommonParamById_1.configCommonParamById.GetIntConfig("VillageInfrMainMoveInterval") ?? 0) / TimeUtil_1.TimeUtil.InverseMillisecond;
        this.TCa = UE.LTweenBPLibrary.Vector2To(GlobalData_1.GlobalData.World, this.uGo, this.GetItem(1).GetAnchorOffset(), e.ToUeVector2D(!0), t, 0, i), this.TCa.OnCompleteCallBack.Bind(() => {
            this.IsTween = !1
        })
    }
    xCa() {
        this.TCa && (this.TCa.Kill(), this.TCa = void 0)
    }
    hlp(e) {
        UiManager_1.UiManager.IsViewOpen("VillageInfrBuildInfoView") ? EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.VillageInfrMainViewOnSelect, e) : UiManager_1.UiManager.OpenView("VillageInfrBuildInfoView", e, (e, i) => {
            e && this.AddChildViewById(i)
        })
    }
}
exports.VillageInfrMainView = VillageInfrMainView;
class VillageInfrTreeItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.Id = 0, this.SelectType = 0, this.aui = !1, this.MFC = void 0, this.Hea = void 0, this.Q1p = void 0, this.X1p = !1, this.yct = e => {
            "GetL" !== e && "GetR" !== e || (this.X1p = !1, this.br_(), this.Q1p?.())
        }, this.pFC = () => {
            this.MFC?.(this.Id, this.SelectType), this.SetSelected(!0)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UITexture],
            [2, UE.UITexture],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UISprite],
            [6, UE.UISprite],
            [7, UE.UIText],
            [8, UE.UITexture],
            [9, UE.UITexture],
            [10, UE.UITexture],
            [11, UE.UISprite]
        ], this.BtnBindInfo = [
            [0, this.pFC]
        ]
    }
    OnStart() {
        this.Hea = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), this.Hea.BindSequenceCloseEvent(this.yct)
    }
    PlayLevelSequenceByName(e) {
        this.Hea?.PlayLevelSequenceByName(e)
    }
    Refresh(e, i, t) {
        this.Id = e, this.SelectType = i, this.X1p = !!t && 1 === t.SelectType && t.SelectId === e, this.P5e(), this.br_(), this.jea(), this.Rxt()
    }
    P5e() {
        var e;
        1 === this.SelectType ? (e = ConfigManager_1.ConfigManager.VillageInfrConfig.GetInfrTreeBuild(this.Id), this.GetText(7).ShowTextNew(e.Name), this.GetSprite(11).SetUIActive(this.Id === ModelManager_1.ModelManager.VillageInfrModel.GetTraceTreeId())) : this.GetSprite(11).SetUIActive(!1)
    }
    r$t() {
        var e;
        return 1 === this.SelectType ? ModelManager_1.ModelManager.VillageInfrModel.GetTreeData(this.Id)?.Status === Protocol_1.Aki.Protocol.DGC.Proto_InfrV2StatusComplete : (e = ConfigManager_1.ConfigManager.VillageInfrConfig.GetInfrMaxLevel(), this.Id >= e)
    }
    br_() {
        var e = this.r$t();
        1 === this.SelectType ? this.GetItem(4).SetUIActive(e) : (this.GetItem(4).SetUIActive(e), this.GetSprite(6).SetChangeColor(e, this.GetSprite(6).changeColor)), this.Qsp()
    }
    Qsp() {
        let e = this.r$t();
        this.X1p && (e = !e);
        var i = this.aui;
        this.GetTexture(1).SetUIActive(!i && !e), this.GetTexture(2).SetUIActive(!i && e), this.GetTexture(8).SetUIActive(i && !e), this.GetTexture(9).SetUIActive(i && e), this.GetTexture(10).SetUIActive(this.X1p)
    }
    jea() {
        1 === this.SelectType ? this.GetSprite(5).SetUIActive(ModelManager_1.ModelManager.VillageInfrModel.GetCanTreeLevelUp(this.Id)) : this.GetSprite(5).SetUIActive(ModelManager_1.ModelManager.VillageInfrModel.GetCanVillageLevelUp())
    }
    Rxt() {
        1 === this.SelectType ? this.GetItem(3).SetUIActive(!ModelManager_1.ModelManager.VillageInfrModel.GetTreeIsUnlock(this.Id)) : this.GetItem(3).SetUIActive(!1)
    }
    SetSelectCb(e) {
        this.MFC = e
    }
    SetOnGetSeqEnd(e) {
        this.Q1p = e
    }
    SetSelected(e) {
        this.aui = e, this.GetExtendToggle(0).SetToggleState(e ? 1 : 0), this.Qsp()
    }
}
//# sourceMappingURL=VillageInfrMainView.js.map