"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TrapDefenseBuildingDevelopBranchSelectView = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../Ui/Common/PopupCaptionItem"),
    GridProxyAbstract_1 = require("../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../Util/LguiUtil");
class TrapDefenseBuildingDevelopBranchSelectView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.Data = void 0, this.CurSelectedId = -1, this.CaptionItem = void 0, this
            .DataList = [], this.Layout = void 0, this.IsInDungeon = !1, this.iGu = () => {
                -1 !== this.CurSelectedId && ControllerHolder_1.ControllerHolder.TrapDefenseController
                    .RequestTrapDefenseDevelopBranch(this.CurSelectedId)
                    .then(i => {
                        i && this.CloseMe()
                    })
            }, this.J2i = () => {
                this.CloseMe()
            }, this.GIl = i => {
                this.CurSelectedId = i === this.CurSelectedId ? -1 : i, this.GetButton(6)
                    ?.SetSelfInteractive(-1 !== this.CurSelectedId), this.UpdateSelected()
            }, this.Bqe = () => {
                var i = new TrapDefenseBuildingDevelopBranchSelectItem;
                return i.OnClickCb = this.GIl, i
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UITexture],
            [2, UE.UIText],
            [3, UE.UIVerticalLayout],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [6, this.iGu]
        ]
    }
    OnStart() {
        var i = this.OpenParam;
        this.IsInDungeon = i.IsInDungeon, this.GetItem(5)
            ?.SetUIActive(this.IsInDungeon), this.GetButton(6)
            ?.RootUIComp.SetUIActive(!this.IsInDungeon), this.CaptionItem = new PopupCaptionItem_1
            .PopupCaptionItem(this.GetItem(0)), this.CaptionItem.SetCloseCallBack(this.J2i), this.Layout =
            new GenericLayout_1.GenericLayout(this.GetVerticalLayout(3), this.Bqe), this.Data = i.Data, this
            .CurSelectedId = this.Data.Id, this.UpdateData()
    }
    OnBeforeDestroy() {
        this.CaptionItem = void 0, this.Data = void 0
    }
    UpdateData() {
        if (this.Data.GetHasBranch()) {
            LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), this.Data.GetName()), this.SetTextureByPath(
                this.Data.GetIconPath(), this.GetTexture(1));
            var t = ModelManager_1.ModelManager.TrapDefenseModel.DecomposeMachineId(this.CurSelectedId),
                e = this.Data.GetBranchCount();
            for (let i = 1; i <= e; i++) {
                var s = {
                        MachineType: t.MachineType,
                        DataType: t.DataType,
                        Level: t.Level,
                        Branch: i
                    },
                    s = ModelManager_1.ModelManager.TrapDefenseModel.ComposeMachineId(s),
                    s = {
                        Id: s,
                        IsCurLevel: this.Data.Id === s,
                        IsSelected: this.Data.Id === s
                    };
                this.DataList.push(s)
            }
            this.Layout.RefreshByData(this.DataList, () => {
                    this.UpdateSelected();
                    for (const i of this.Layout.GetLayoutItemList()) i.GetRootItem()
                        .SetRaycastTarget(!this.IsInDungeon)
                }, !0), this.CurSelectedId = 0 < t.Branch ? this.Data.Id : -1, this.GetButton(6)
                ?.SetSelfInteractive(-1 !== this.CurSelectedId)
        } else this.CloseMe()
    }
    UpdateSelected() {
        for (const i of this.DataList) i.IsSelected = this.CurSelectedId === i.Id;
        for (const t of this.Layout.GetLayoutItemList()) t.UpdateSelected()
    }
}
exports.TrapDefenseBuildingDevelopBranchSelectView = TrapDefenseBuildingDevelopBranchSelectView;
class TrapDefenseBuildingDevelopBranchSelectItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.Data = void 0, this.OnClickCb = void 0, this.EXu = () => {
            this.OnClickCb && this.OnClickCb(this.Data.Id)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIExtendToggle],
            [2, UE.UIText]
        ], this.BtnBindInfo = [
            [1, this.EXu]
        ]
    }
    Refresh(i, t, e) {
        this.Data = i;
        var s = ModelManager_1.ModelManager.TrapDefenseModel.DecomposeMachineId(i.Id),
            h = ModelManager_1.ModelManager.TrapDefenseModel.ViewModelBuildingDevelop.GetBranchName(s.Branch);
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), h), 1 === s.MachineType ? (h = ConfigManager_1
                .ConfigManager.TrapDefenseConfig.GetBuildingById(i.Id), LguiUtil_1.LguiUtil.SetLocalTextNew(this
                    .GetText(0), h.DescDetail, ...h.DescArgs)) : (s = ConfigManager_1.ConfigManager
                .TrapDefenseConfig.GetAuxiliaryById(i.Id), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0),
                    s.DescDetail, ...s.DescArgs)), i.IsSelected ? this.GetExtendToggle(1)
            ?.SetToggleState(1) : this.GetExtendToggle(1)
            ?.SetToggleState(0)
    }
    UpdateSelected() {
        this.Data.IsSelected ? this.GetExtendToggle(1)
            ?.SetToggleState(1) : this.GetExtendToggle(1)
            ?.SetToggleState(0)
    }
}
//# sourceMappingURL=TrapDefenseBuildingDevelopBranchSelectView.js.map
