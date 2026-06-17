"use strict";
Object.defineProperty(exports, "__esModule", {
        value: !0
    }), exports.DollPlayDescriptionItemTemplateData = exports.DollDescriptionItemTemplateData = exports
    .DollDescriptionIconItemPanel = exports.DollDescriptionItem = exports.DollPlayDescriptionItem = exports
    .DollGrabMachineHelpInfoView = void 0;
const UE = require("ue"),
    DollGrabMachineHelpInfoAll_1 = require("../../../../Core/Define/ConfigQuery/DollGrabMachineHelpInfoAll"),
    GridProxyAbstract_1 = require("../../../Module/Util/Grid/GridProxyAbstract"),
    SyncGridProxyAbstract_1 = require("../../../Module/Util/Grid/SyncGridProxyAbstract"),
    GenericLayout_1 = require("../../../Module/Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../Module/Util/LguiUtil"),
    MultiTemplateScrollView_1 = require("../../../Module/Util/ScrollView/MultiTemplateScrollView"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    UiManager_1 = require("../../../Ui/UiManager");
class DollGrabMachineHelpInfoView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.Kda = void 0, this.B7t = void 0, this.RSC = void 0, this.fVl = -1, this
            .Scg = [], this.Hwn = () => {
                var e = new TabItem;
                return e.SetTabClickCallback(this.l6c), e
            }, this.l6c = e => {
                this.fVl = e, this.B7t?.SelectGridProxy(e), this.$z0()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIMultiTemplateScrollViewComponent],
            [3, UE.UILayoutBase],
            [4, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        this.B7t = new GenericLayout_1.GenericLayout(this.GetLayoutBase(3), this.Hwn, this.GetItem(4)
                .GetOwner()), this.B7t.RefreshByData([0, 1], () => {
                this.B7t?.GetLayoutItemByIndex(0)
                    ?.SetToggleSelect(!0, !0), this.B7t?.GetLayoutItemByIndex(1)
                    ?.SetToggleSelect(!1, !1)
            }), this.RSC = new MultiTemplateScrollView_1.MultiTemplateScrollView(this
                .GetMultiTemplateScrollViewComponent(2)), this.Kda = new DollGrabMachineHelpInfoCaptionPanel,
            await Promise.all([this.Kda.CreateByActorAsync(this.GetItem(0)
                .GetOwner())])
    }
    OnBeforeShow() {
        this.GetItem(0)
            ?.SetUIActive(!0)
    }
    $z0() {
        this.Ecg();
        var e = new MultiTemplateScrollView_1.MultiTemplateScrollViewRefreshContext(this.Scg);
        e.ScrollToGridIndex = 0, this.RSC?.RefreshByData(e)
    }
    Ecg() {
        var e, t;
        this.Scg = [], 0 === this.fVl ? DollGrabMachineHelpInfoAll_1.configDollGrabMachineHelpInfoAll
            .GetConfigList()
            ?.forEach(e => {
                var e = {
                        IconPath: e.IconPath,
                        TextTitle: e.Name,
                        TextContent: e.Description
                    },
                    t = new DollDescriptionItemTemplateData;
                t.Data = e, this.Scg.push(t)
            }) : (e = {
                    IconPath: "",
                    TextTitle: "KClawIntro_Title",
                    TextContent: "KClawIntro_Desc"
                }, (t = new DollPlayDescriptionItemTemplateData)
                .Data = e, this.Scg.push(t), e = {
                    IconPath: "",
                    TextTitle: "KClawRule_Title",
                    TextContent: "KClawRule_Desc"
                }, (t = new DollPlayDescriptionItemTemplateData)
                .Data = e, this.Scg.push(t))
    }
}
exports.DollGrabMachineHelpInfoView = DollGrabMachineHelpInfoView;
class TabItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.vua = -1, this.HEu = void 0, this.kqe = () => {
            this.HEu?.(this.vua)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIExtendToggle],
            [2, UE.UIItem]
        ], this.BtnBindInfo = [
            [1, this.kqe]
        ]
    }
    Refresh(e, t, i) {
        this.vua = e
    }
    SetTabClickCallback(e) {
        this.HEu = e
    }
    OnDeselected(e) {
        this.SetToggleSelect(!1, !1)
    }
    SetToggleSelect(e, t) {
        this.GetExtendToggle(1)
            ?.SetToggleStateForce(e ? 1 : 0, t)
    }
}
class DollGrabMachineHelpInfoCaptionPanel extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.Wz0 = void 0, this.xpt = () => {
            UiManager_1.UiManager.IsViewOpen("DollGrabMachineHelpInfoView") && UiManager_1.UiManager
                .CloseView("DollGrabMachineHelpInfoView")
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UIText],
            [2, UE.UIButtonComponent],
            [3, UE.UIButtonComponent],
            [4, UE.UIHorizontalLayout],
            [5, UE.UIHorizontalLayout],
            [6, UE.UIHorizontalLayout],
            [7, UE.UIHorizontalLayout]
        ], this.BtnBindInfo = [
            [3, this.xpt]
        ]
    }
    OnBeforeCreate() {
        this.Wz0 = this.GetButton(2)
            ?.GetOwner()
            ?.GetComponentByClass(UE.UIItem.StaticClass()), this.Wz0?.SetUIActive(!1)
    }
}
class DollPlayDescriptionItem extends SyncGridProxyAbstract_1.SyncGridProxyAbstract {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIText]
        ]
    }
    Refresh(e) {
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), e.TextTitle), LguiUtil_1.LguiUtil.SetLocalTextNew(
            this.GetText(1), e.TextContent)
    }
}
exports.DollPlayDescriptionItem = DollPlayDescriptionItem;
class DollDescriptionItem extends SyncGridProxyAbstract_1.SyncGridProxyAbstract {
    constructor() {
        super(...arguments), this.Kz0 = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIText],
            [2, UE.UIText]
        ]
    }
    OnStart() {
        this.Kz0 = new DollDescriptionIconItemPanel, this.Kz0.CreateThenShowByActor(this.GetItem(0)
            .GetOwner())
    }
    Refresh(e) {
        this.Kz0?.SetIconTexture(e.IconPath), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), e.TextTitle),
            LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), e.TextContent)
    }
}
exports.DollDescriptionItem = DollDescriptionItem;
class DollDescriptionIconItemPanel extends UiPanelBase_1.UiPanelBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UITexture],
            [2, UE.UIItem],
            [3, UE.UIText],
            [4, UE.UISprite],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UISprite],
            [9, UE.UIItem],
            [10, UE.UIItem]
        ]
    }
    SetIconTexture(e) {
        this.SetTextureByPath(e, this.GetTexture(1))
    }
}
exports.DollDescriptionIconItemPanel = DollDescriptionIconItemPanel;
class DollDescriptionItemTemplateData {
    constructor() {
        this.Data = void 0
    }
    GetTemplateIndex() {
        return 1
    }
    CreateProxy() {
        return new DollDescriptionItem
    }
}
exports.DollDescriptionItemTemplateData = DollDescriptionItemTemplateData;
class DollPlayDescriptionItemTemplateData {
    constructor() {
        this.Data = void 0
    }
    GetTemplateIndex() {
        return 0
    }
    CreateProxy() {
        return new DollPlayDescriptionItem
    }
}
exports.DollPlayDescriptionItemTemplateData = DollPlayDescriptionItemTemplateData;
//# sourceMappingURL=DollGrabMachineHelpInfoView.js.map
