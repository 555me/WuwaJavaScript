"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.VillageInfrMainView = void 0;
const UE = require("ue"),
    Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    RedDotController_1 = require("../../../../RedDot/RedDotController"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    UiViewBase_1 = require("../../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../../Ui/Common/PopupCaptionItem"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    VillageInfrController_1 = require("../../VillageInfrController");
class VillageInfrMainView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.KO1 = 0, this.tJl = 0, this._FC = [], this.uFC = [2, 3, 4, 5], this.cFC = new Map, this.dFC = new VillageInfrTreeItem, this.Qyi = new PopupCaptionItem_1.PopupCaptionItem, this.Xpt = void 0, this.mFC = () => {
            this.gFC(), this.fFC()
        }, this.CFC = () => {
            this.eaf()
        }, this.R2e = () => {
            UiManager_1.UiManager.OpenView("VillageInfrTaskMainView")
        }, this.pFC = (i, e) => {
            this.Xpt?.SetSelected(!1), this.KO1 = i, this.tJl = e, this.Xpt = this._FC.find(e => e.Id === i), UiManager_1.UiManager.OpenView("VillageInfrBuildInfoView", {
                SelectType: this.tJl,
                SelectId: this.KO1,
                IsDelivery: !1,
                CloseCb: this.n$C
            }, (e, i) => {
                e && this.AddChildViewById(i)
            }), this.R7m()
        }, this.vFC = (e, i) => {
            this.Xpt?.SetSelected(!1), this.KO1 = e, this.tJl = i, this.Xpt = this.dFC, UiManager_1.UiManager.OpenView("VillageInfrBuildInfoView", {
                SelectType: this.tJl,
                SelectId: ModelManager_1.ModelManager.VillageInfrModel.GetVillageLevel(),
                IsDelivery: !1,
                CloseCb: this.n$C
            }, (e, i) => {
                e && this.AddChildViewById(i)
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
            [9, UE.UIItem]
        ], this.BtnBindInfo = [
            [7, this.R2e]
        ]
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.VillageInfrTreeDataUpdate, this.mFC), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.VillageInfrActivityTaskDataUpdate, this.CFC)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.VillageInfrTreeDataUpdate, this.mFC), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.VillageInfrActivityTaskDataUpdate, this.CFC)
    }
    async OnBeforeStartAsync() {
        await Promise.all([this.e7a(), this.yFC(), this.SFC(), VillageInfrController_1.VillageInfrController.RequestInfrV2Info()])
    }
    async e7a() {
        await this.Qyi.CreateThenShowByActorAsync(this.GetItem(0).GetOwner()), this.Qyi.SetCloseCallBack(() => {
            this.CloseMe()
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
        this.gFC(), this.fFC(), this.eaf(), this.R7m(), RedDotController_1.RedDotController.BindRedDot("VillageInfrTask", this.GetItem(9)), this.OpenParam && this.OpenParam.BuildFinishParam && UiManager_1.UiManager.OpenView("VillageInfrBuildFinishTipView", this.OpenParam.BuildFinishParam)
    }
    OnBeforeDestroy() {
        RedDotController_1.RedDotController.UnBindRedDot("VillageInfrTask")
    }
    gFC() {
        this.cFC.clear();
        var i = ConfigManager_1.ConfigManager.VillageInfrConfig.GetInfrTreeBuildAll();
        for (let e = 0; e < this._FC.length; e++) {
            var t = this._FC[e],
                s = this.uFC[e];
            this.cFC.set(i[e].Id, s), t.Refresh(i[e].Id, 1), t.SetSelectCb(this.pFC)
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
        this.Qyi.SetCloseBtnActive(0 === this.tJl), this.Qyi.SetHelpBtnActive(0 === this.tJl), this.GetButton(7)?.RootUIComp.SetUIActive(0 === this.tJl)
    }
}
exports.VillageInfrMainView = VillageInfrMainView;
class VillageInfrTreeItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.Id = 0, this.SelectType = 0, this.MFC = void 0, this.pFC = () => {
            this.MFC?.(this.Id, this.SelectType)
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
            [7, UE.UIText]
        ], this.BtnBindInfo = [
            [0, this.pFC]
        ]
    }
    Refresh(e, i) {
        this.Id = e, this.SelectType = i, this.P5e(), this.br_(), this.jea(), this.Rxt()
    }
    P5e() {
        var e;
        1 === this.SelectType && (e = ConfigManager_1.ConfigManager.VillageInfrConfig.GetInfrTreeBuild(this.Id), this.GetText(7).ShowTextNew(e.Name))
    }
    br_() {
        var e;
        1 === this.SelectType ? (e = ModelManager_1.ModelManager.VillageInfrModel.GetTreeData(this.Id)?.Status === Protocol_1.Aki.Protocol.DGC.Proto_InfrV2StatusComplete, this.GetTexture(1).SetUIActive(!e), this.GetTexture(2).SetUIActive(e), this.GetItem(4).SetUIActive(e)) : (e = ConfigManager_1.ConfigManager.VillageInfrConfig.GetInfrMaxLevel(), this.GetTexture(1).SetUIActive(this.Id < e), this.GetTexture(2).SetUIActive(this.Id >= e), this.GetItem(4).SetUIActive(this.Id >= e), this.GetSprite(6).SetChangeColor(this.Id >= e, this.GetSprite(6).changeColor))
    }
    jea() {
        1 === this.SelectType ? this.GetSprite(5).SetUIActive(ModelManager_1.ModelManager.VillageInfrModel.GetCanTreeLevelUp(this.Id)) : this.GetSprite(5).SetUIActive(ModelManager_1.ModelManager.VillageInfrModel.GetCanVillageLevelUp())
    }
    Rxt() {
        1 === this.SelectType ? this.GetItem(3).SetUIActive(ModelManager_1.ModelManager.VillageInfrModel.GetTreeIsUnlock(this.Id)) : this.GetItem(3).SetUIActive(!1)
    }
    SetSelectCb(e) {
        this.MFC = e
    }
    SetSelected(e) {
        this.GetExtendToggle(0).SetToggleState(e ? 1 : 0)
    }
}
//# sourceMappingURL=VillageInfrMainView.js.map