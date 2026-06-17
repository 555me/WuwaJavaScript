"use strict";
Object.defineProperty(exports, "__esModule", {
        value: !0
    }), exports.TrapDefenseDevelopPreviewLevelBranchItem = exports.TrapDefenseDevelopPreviewLevelInfoItem = exports
    .TrapDefenseDevelopPreviewLevelPointItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../Util/LguiUtil");
class TrapDefenseDevelopPreviewLevelPointItem extends GridProxyAbstract_1.GridProxyAbstract {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem]
        ]
    }
    Refresh(e, t, r) {
        this.GetItem(0)
            ?.SetUIActive(e)
    }
}
exports.TrapDefenseDevelopPreviewLevelPointItem = TrapDefenseDevelopPreviewLevelPointItem;
class TrapDefenseDevelopPreviewLevelInfoItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.Data = void 0, this.Layout = void 0, this.Bqe = () =>
            new TrapDefenseDevelopPreviewLevelBranchItem
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIArtText],
            [1, UE.UIVerticalLayout],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UISprite],
            [6, UE.UIItem]
        ]
    }
    OnStart() {
        this.Layout = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(1), this.Bqe)
    }
    OnBeforeDestroy() {
        this.Layout = void 0
    }
    Refresh(e, t, r) {
        var i = (this.Data = e)
            .Id,
            i = ModelManager_1.ModelManager.TrapDefenseModel.DecomposeMachineId(i);
        this.GetItem(6)
            ?.SetAlpha(e.IsCurLevel ? 1 : .75), this.GetSprite(5)
            ?.SetUIActive(!e.IsCurLevel), this.GetItem(4)
            ?.SetUIActive(e.IsCurLevel), this.GetArtText(0)
            ?.SetText(10 <= i.Level ? String(i.Level) : "0" + i.Level), this.GetItem(3)
            ?.SetUIActive(e.IsCurLevel), this.RefreshData()
    }
    RefreshData() {
        var e, t, r = ModelManager_1.ModelManager.TrapDefenseModel.DecomposeMachineId(this.Data.Id);
        let i = !1,
            s = 0;
        if (1 === r.MachineType ? (e = ConfigManager_1.ConfigManager.TrapDefenseConfig.GetBuildingById(this.Data
                    .Id), t = (e = ConfigManager_1.ConfigManager.TrapDefenseConfig.GetBuildingTypeById(e
                    .BuildingType))
                .MaxLevel, i = r.Level === t, s = e.BranchCount) : (t = ConfigManager_1.ConfigManager
                .TrapDefenseConfig.GetAuxiliaryById(this.Data.Id), t = (e = ConfigManager_1.ConfigManager
                    .TrapDefenseConfig.GetAuxiliaryTypeById(t.AuxiliaryType))
                .MaxLevel, s = e.BranchCount, i = r.Level === t), i && 1 < s) {
            var a = [];
            for (let e = 0; e <= s; e++) {
                var n = {
                        MachineType: r.MachineType,
                        DataType: r.DataType,
                        Level: r.Level,
                        Branch: e
                    },
                    n = ModelManager_1.ModelManager.TrapDefenseModel.ComposeMachineId(n),
                    o = this.Data.IsCurLevel && n !== this.Data.Id && 0 !== e,
                    n = {
                        Id: n,
                        IsCurLevel: (0 === e || n === this.Data.Id) && this.Data.IsCurLevel,
                        NeedAlpha: !!o || void 0
                    };
                a.push(n)
            }
            this.Layout.RefreshByData(a, void 0, !0)
        } else this.Layout.RefreshByData([this.Data], void 0, !0)
    }
}
exports.TrapDefenseDevelopPreviewLevelInfoItem = TrapDefenseDevelopPreviewLevelInfoItem;
class TrapDefenseDevelopPreviewLevelBranchItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.Data = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIText],
            [2, UE.UIText],
            [3, UE.UIItem]
        ]
    }
    Refresh(e, t, r) {
        var i = (this.Data = e)
            .Id,
            i = ModelManager_1.ModelManager.TrapDefenseModel.DecomposeMachineId(i);
        let s = !1,
            a = 0;
        var n, o, h = 1 === i.MachineType;
        a = (h ? (h = ConfigManager_1.ConfigManager.TrapDefenseConfig.GetBuildingById(this.Data.Id), n = (o =
                    ConfigManager_1.ConfigManager.TrapDefenseConfig.GetBuildingTypeById(h.BuildingType))
                .MaxLevel, LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), h.DescDetail, ...h
                    .DescDetailArgs), s = i.Level === n, o) : (h = ConfigManager_1.ConfigManager
                .TrapDefenseConfig.GetAuxiliaryById(this.Data.Id), o = (n = ConfigManager_1.ConfigManager
                    .TrapDefenseConfig.GetAuxiliaryTypeById(h.AuxiliaryType))
                .MaxLevel, LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), h.DescDetail, ...h
                    .DescDetailArgs), s = i.Level === o, n))
            .BranchCount, this.GetItem(0)
            ?.SetUIActive(s && 1 < a), s && 1 < a && (h = ModelManager_1.ModelManager.TrapDefenseModel
                .ViewModelBuildingDevelop.GetBranchName(i.Branch), LguiUtil_1.LguiUtil.SetLocalTextNew(this
                    .GetText(1), h), this.GetItem(3)
                ?.SetUIActive(e.IsCurLevel)), this.RootItem?.SetAlpha(e.NeedAlpha ? .5 : 1)
    }
}
exports.TrapDefenseDevelopPreviewLevelBranchItem = TrapDefenseDevelopPreviewLevelBranchItem;
//# sourceMappingURL=TrapDefenseBuildingDevelopPreviewItem.js.map
