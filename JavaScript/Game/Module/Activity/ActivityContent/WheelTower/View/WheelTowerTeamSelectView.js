"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WheelTowerTeamSelectView = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../../../Ui/Common/PopupCaptionItem"),
    LevelSequencePlayer_1 = require("../../../../Common/LevelSequencePlayer"),
    ConfirmBoxDefine_1 = require("../../../../ConfirmBox/ConfirmBoxDefine"),
    WheelTowerRoleInfoPanel_1 = require("../Component/TeamSelect/WheelTowerRoleInfoPanel"),
    WheelTowerStrShowPanel_1 = require("../Component/TeamSelect/WheelTowerStrShowPanel"),
    WheelTowerTeamSelectMainPanel_1 = require("../Component/TeamSelect/WheelTowerTeamSelectMainPanel");
class WheelTowerTeamSelectView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.Qyi = void 0, this.mof = void 0, this.LSc = void 0, this.smf = void 0, this
            .Hea = void 0, this._a_ = e => {
                var o, i = 0 === ModelManager_1.ModelManager.WheelTowerModel.SelectedRoleList.length;
                const r = ModelManager_1.ModelManager.WheelTowerModel.GetRealRoleId(e);
                0 !== r && ModelManager_1.ModelManager.WheelTowerModel.IsSelectRole(r) ? ((o =
                        new ConfirmBoxDefine_1.ConfirmBoxDataNew(407))
                    .FunctionMap.set(2, () => {
                        ModelManager_1.ModelManager.WheelTowerModel.TryAddOrDeleteRole(r),
                            ModelManager_1.ModelManager.WheelTowerModel.TryAddOrDeleteRole(e), this.mof
                            ?.RefreshPanel()
                    }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(o)) : (
                    0 !== (o = ModelManager_1.ModelManager.WheelTowerModel.GetTemplateRoleId(e)) &&
                    ModelManager_1.ModelManager.WheelTowerModel.IsSelectRole(o) && ModelManager_1
                    .ModelManager.WheelTowerModel.TryAddOrDeleteRole(o), ModelManager_1.ModelManager
                    .WheelTowerModel.TryAddOrDeleteRole(e)), this.KVm(e, i)
            }, this.Frf = e => {
                const o = [];
                for (let e = 0; e < ModelManager_1.ModelManager.WheelTowerModel.GetTeamMaxRoleCount(); e++) o
                    .push(0);
                e = ModelManager_1.ModelManager.EditFormationModel.GetFormationData(e);
                let i = 0;
                e?.GetRoleDataMapWithTrial(!1)
                    .forEach(e => {
                        o[i] = e.ConfigId, i++
                    });
                for (const t of ModelManager_1.ModelManager.WheelTowerModel.TmpSelectedRoleMap.values()) {
                    var r = ModelManager_1.ModelManager.RoleModel.GetRoleCurrentBranchId(t);
                    0 < r && ModelManager_1.ModelManager.RoleModel.SetRoleSkillBranchGamePlayCache(t, r,
                        "WheelTower")
                }
                ModelManager_1.ModelManager.WheelTowerModel.SetTmpSelectRoleList(o.filter(e => 0 < e)), this.smf
                    ?.Refresh()
            }, this.fof = (e, o) => {
                this.KVm(o, !0), this.smf?.Refresh(), this.smf?.SetUiActive(1 === e), this.LSc?.SetUiActive(
                    1 !== e)
            }, this.p5t = () => {
                ModelManager_1.ModelManager.WheelTowerModel.TmpToSelect(), this.CloseMe()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIButtonComponent],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        var e = [];
        this.Qyi = new PopupCaptionItem_1.PopupCaptionItem, e.push(this.Qyi.CreateThenShowByActorAsync(this
                .GetItem(0)
                .GetOwner())), this.mof = new WheelTowerTeamSelectMainPanel_1.WheelTowerTeamSelectMainPanel, e
            .push(this.mof.CreateThenShowByActorAsync(this.GetItem(2)
                .GetOwner())), this.LSc = new WheelTowerRoleInfoPanel_1.WheelTowerRoleInfoPanel, e.push(this.LSc
                .CreateThenShowByActorAsync(this.GetItem(3)
                    .GetOwner())), this.smf = new WheelTowerStrShowPanel_1.WheelTowerStrShowPanel, e.push(this
                .smf.CreateThenShowByActorAsync(this.GetItem(4)
                    .GetOwner())), await Promise.all(e)
    }
    OnStart() {
        this.Qyi?.SetCloseCallBack(() => {
            this.CloseMe()
        });
        var e = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("WheelTower_ActivityIcon");
        this.Qyi?.SetTitleIcon(e), this.mof.OnRoleSelect = this._a_, this.mof.OnTeamSelect = this.Frf, this.mof
            .OnSelectModeChange = this.fof, this.LSc.OnClickConfirm = this.p5t, this.smf.OnClickConfirm = this
            .p5t, ModelManager_1.ModelManager.WheelTowerModel.SelectToTmp(), this.Hea =
            new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem)
    }
    OnBeforeShow() {
        this.mof?.RefreshPanel(), this.KVm(ModelManager_1.ModelManager.WheelTowerModel.TmpSelectRoleId, !0)
    }
    OnBeforeDestroy() {
        this.Hea?.Clear()
    }
    KVm(e, o = !1) {
        this.LSc?.RefreshLeftBtn(), (e !== ModelManager_1.ModelManager.WheelTowerModel.TmpSelectRoleId && 0 <
            e || o) && (this.Hea?.PlayOrReplaySequenceByName("Switch"), this.LSc?.Refresh(e))
    }
    GetGuideUiItemAndUiItemForShowEx(e) {
        if ("RoleTab" === e[0]) return e = Number(e[1]), (e = this.mof?.GetTabItem(e)) ? [e, e] : void 0
    }
}
exports.WheelTowerTeamSelectView = WheelTowerTeamSelectView;
//# sourceMappingURL=WheelTowerTeamSelectView.js.map
