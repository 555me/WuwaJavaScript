"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FightPhotoTabItem = void 0;
const UE = require("ue"),
    Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    checkedStates = [3, 4, 5],
    uncheckedStates = [0, 1, 2];
class FightPhotoTabItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.RD0 = 1, this.OnToggleClick = e => {}, this.kqe = () => {
            this.OnToggleClick(this.RD0)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UIExtendToggleSpriteTransition],
            [2, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.kqe]
        ]
    }
    OnStart() {
        this.GetExtendToggle(0)
            .bLockStateOnSelect = !0
    }
    async RefreshAsync(e, t, r) {
        this.RD0 = e;
        var i = ConfigManager_1.ConfigManager.PhotographConfig?.GetFightPhotoTabConfigById(e),
            s = this.GetUiExtendToggleSpriteTransition(1);
        i && (await this.SetExtendToggleSpriteTransitionByStateList(i.Icon, s, checkedStates), await this
                .SetExtendToggleSpriteTransitionByStateList(i.UnselectedIcon, s, uncheckedStates)), this
            .GetItem(2)
            ?.SetUIActive(this.KD0(e))
    }
    KD0(e) {
        e = ConfigManager_1.ConfigManager.PhotographConfig?.GetFightPhotoTabConfigById(e);
        return !!e?.IsShowRedDot && !ModelManager_1.ModelManager.ServerStorageModel.Get(Protocol_1.Aki.Protocol
                .Wjg.Proto_FightPhotoTab)
            .Has(e.Id)
    }
    QD0() {
        var e, t = ConfigManager_1.ConfigManager.PhotographConfig?.GetFightPhotoTabConfigById(this.RD0);
        !t?.IsShowRedDot || (e = ModelManager_1.ModelManager.ServerStorageModel.Get(Protocol_1.Aki.Protocol.Wjg
                .Proto_FightPhotoTab))
            .Has(t.Id) || (e.Add(t.Id), this.GetItem(2)
                ?.SetUIActive(!1), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RedDotPhotoSetup))
    }
    OnSelected(e) {
        this.GetExtendToggle(0)
            ?.SetToggleStateForce(1), this.QD0()
    }
    OnDeselected(e) {
        this.GetExtendToggle(0)
            ?.SetToggleStateForce(0)
    }
    GetKey(e, t) {
        return e
    }
}
exports.FightPhotoTabItem = FightPhotoTabItem;
//# sourceMappingURL=FightPhotoTabItem.js.map
