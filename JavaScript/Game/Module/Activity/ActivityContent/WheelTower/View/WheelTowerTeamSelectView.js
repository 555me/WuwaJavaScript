"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WheelTowerTeamSelectView = void 0;
const UE = require("ue"),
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
        super(...arguments), this.Qyi = void 0, this.aif = void 0, this.LSc = void 0, this.Kuf = void 0, this.Hea = void 0, this._a_ = e => {
            const t = ModelManager_1.ModelManager.WheelTowerModel.GetRealRoleId(e);
            var i;
            0 !== t && ModelManager_1.ModelManager.WheelTowerModel.IsSelectRole(t) ? ((i = new ConfirmBoxDefine_1.ConfirmBoxDataNew(407)).FunctionMap.set(2, () => {
                ModelManager_1.ModelManager.WheelTowerModel.TryAddOrDeleteRole(t), ModelManager_1.ModelManager.WheelTowerModel.TryAddOrDeleteRole(e), this.aif?.RefreshPanel()
            }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(i)) : (0 !== (i = ModelManager_1.ModelManager.WheelTowerModel.GetTemplateRoleId(e)) && ModelManager_1.ModelManager.WheelTowerModel.IsSelectRole(i) && ModelManager_1.ModelManager.WheelTowerModel.TryAddOrDeleteRole(i), ModelManager_1.ModelManager.WheelTowerModel.TryAddOrDeleteRole(e)), this.L5m(e)
        }, this.Utf = e => {
            const t = [];
            for (let e = 0; e < ModelManager_1.ModelManager.WheelTowerModel.GetTeamMaxRoleCount(); e++) t.push(0);
            e = ModelManager_1.ModelManager.EditFormationModel.GetFormationData(e);
            let i = 0;
            e?.GetRoleDataMapWithTrial(!1).forEach(e => {
                t[i] = e.ConfigId, i++
            }), ModelManager_1.ModelManager.WheelTowerModel.SetTmpSelectRoleList(t.filter(e => 0 < e)), this.Kuf?.Refresh()
        }, this.hif = (e, t) => {
            this.L5m(t, !0), this.Kuf?.Refresh(), this.Kuf?.SetUiActive(1 === e), this.LSc?.SetUiActive(1 !== e)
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
        this.Qyi = new PopupCaptionItem_1.PopupCaptionItem, e.push(this.Qyi.CreateThenShowByActorAsync(this.GetItem(0).GetOwner())), this.aif = new WheelTowerTeamSelectMainPanel_1.WheelTowerTeamSelectMainPanel, e.push(this.aif.CreateThenShowByActorAsync(this.GetItem(2).GetOwner())), this.LSc = new WheelTowerRoleInfoPanel_1.WheelTowerRoleInfoPanel, e.push(this.LSc.CreateThenShowByActorAsync(this.GetItem(3).GetOwner())), this.Kuf = new WheelTowerStrShowPanel_1.WheelTowerStrShowPanel, e.push(this.Kuf.CreateThenShowByActorAsync(this.GetItem(4).GetOwner())), await Promise.all(e)
    }
    OnStart() {
        this.Qyi?.SetCloseCallBack(() => {
            this.CloseMe()
        }), this.aif.OnRoleSelect = this._a_, this.aif.OnTeamSelect = this.Utf, this.aif.OnSelectModeChange = this.hif, this.LSc.OnClickConfirm = this.p5t, this.Kuf.OnClickConfirm = this.p5t, ModelManager_1.ModelManager.WheelTowerModel.SelectToTmp(), this.Hea = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem)
    }
    OnBeforeShow() {
        this.aif?.RefreshPanel()
    }
    OnBeforeDestroy() {
        this.Hea?.Clear()
    }
    L5m(e, t = !1) {
        (e !== ModelManager_1.ModelManager.WheelTowerModel.TmpSelectRoleId && 0 < e || t) && (this.Hea?.PlayOrReplaySequenceByName("Switch"), this.LSc?.Refresh(e))
    }
    GetGuideUiItemAndUiItemForShowEx(e) {
        if ("RoleTab" === e[0]) return e = Number(e[1]), (e = this.aif?.GetTabItem(e)) ? [e, e] : void 0
    }
}
exports.WheelTowerTeamSelectView = WheelTowerTeamSelectView;
//# sourceMappingURL=WheelTowerTeamSelectView.js.map