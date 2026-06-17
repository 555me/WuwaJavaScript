"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.NewcomerSignInItem = void 0;
const UE = require("ue"),
    Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    CommonItemSmallItemGrid_1 = require("../../../Common/ItemGrid/CommonItemSmallItemGrid"),
    RoleController_1 = require("../../../RoleUi/RoleController"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    ActivitySevenDaySignController_1 = require("../SevenDaySign/ActivitySevenDaySignController");
class NewcomerSignInItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this._Ne = void 0, this.ZZ0 = void 0, this.CNe = void 0, this.CanGetReward = !1,
            this.ETt = 0, this.kqe = () => {
                this.CNe && this.CNe.GetRewardStateByDay(this.GridIndex) === Protocol_1.Aki.Protocol.zps.CMs &&
                    ActivitySevenDaySignController_1.ActivitySevenDaySignController.GetRewardByDay(this.CNe.Id,
                        this.GridIndex)
            }, this.ssp = () => {
                var t;
                this.CNe && (this.CNe.GetRewardStateByDay(this.GridIndex) === Protocol_1.Aki.Protocol.zps.CMs ?
                    ActivitySevenDaySignController_1.ActivitySevenDaySignController.GetRewardByDay(this.CNe
                        .Id, this.GridIndex) : (t = this.ZZ0 ? this.ZZ0.get(this.GridIndex + 1) : void 0) &&
                    1 === t.PreviewType ? RoleController_1.RoleController.OpenRoleMainView(1, 0, t
                        .PreviewList) : ControllerHolder_1.ControllerHolder.ItemController
                    .OpenItemTipsByItemId(this.ETt))
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UIItem],
            [2, UE.UIText],
            [3, UE.UIText],
            [4, UE.UIItem],
            [5, UE.UIText],
            [6, UE.UIText],
            [7, UE.UIItem],
            [8, UE.UIItem],
            [9, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.kqe]
        ]
    }
    async OnBeforeStartAsync() {
        this._Ne = new CommonItemSmallItemGrid_1.CommonItemSmallItemGrid, await this._Ne
            .CreateThenShowByActorAsync(this.GetItem(7)
                .GetOwner()), this._Ne.BindOnCanExecuteChange(() => !1), this._Ne.BindOnExtendToggleClicked(this
                .ssp), this._Ne.SetAllowClickBack(!1)
    }
    nq0(t) {
        switch (t) {
            case Protocol_1.Aki.Protocol.zps.Z6n:
                return "NeedSign";
            case Protocol_1.Aki.Protocol.zps.CMs:
                return "CanGetReward";
            case Protocol_1.Aki.Protocol.zps.ovs:
                return "CollectActivity_state_recived";
            default:
                return "NeedSign"
        }
    }
    SetDayText(t) {
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), "DayNum", t), LguiUtil_1.LguiUtil.SetLocalTextNew(
            this.GetText(5), "DayNum", t)
    }
    SetStateText(t) {
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(3), t), LguiUtil_1.LguiUtil.SetLocalTextNew(this
            .GetText(6), t)
    }
    Refresh(t, i, e) {
        var r, o;
        this.CNe && (this.GridIndex = e, o = this.CNe.GetRewardStateByDay(e) ?? Protocol_1.Aki.Protocol.zps.Z6n,
            this.ETt = t.ItemId, this.SetDayText(e + 1), e = o === Protocol_1.Aki.Protocol.zps.ovs, r =
            o === Protocol_1.Aki.Protocol.zps.CMs, this.CanGetReward = r, this.SetStateText(this.nq0(o)),
            this.GetItem(1)
            .SetUIActive(!r), this.GetItem(4)
            .SetUIActive(r), this.GetItem(8)
            .SetUIActive(e), this.GetItem(9)
            .SetUIActive(r), o = [{
                ItemId: t.ItemId,
                IncId: 0
            }, t.Count], this._Ne.Refresh(o), this._Ne?.SetReceivableVisible(r))
    }
    SetActivityData(t) {
        this.CNe = t
    }
    SetGrandRewardConfigMap(t) {
        this.ZZ0 = t
    }
}
exports.NewcomerSignInItem = NewcomerSignInItem;
//# sourceMappingURL=NewcomerSignInItem.js.map
