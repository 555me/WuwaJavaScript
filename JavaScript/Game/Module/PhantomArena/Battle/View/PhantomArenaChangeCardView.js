"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PhantomArenaChangeCardView = void 0;
const UE = require("ue"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../../Ui/Base/UiViewBase"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    PhantomArenaReplaceCard_1 = require("../Card/PhantomArenaReplaceCard"),
    PhantomArenaBattleTips_1 = require("./Panel/PhantomArenaBattleTips");
class PhantomArenaChangeCardView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.Layout = void 0, this._U1 = void 0, this.Qi1 = new Set, this.uU1 = -1, this
            .Ki1 = () => {
                var e = new PhantomArenaReplaceCard_1.PhantomArenaReplaceCard;
                return e.ClickCallback = this.Ui1, e
            }, this.qAt = () => {
                ControllerHolder_1.ControllerHolder.PhantomArenaBattleController
                    .RequestPhantomBattleDealCardReplace(Array.from(this.Qi1))
            }, this.Xi1 = () => {
                this.cU1()
            }, this.Ui1 = (e, t) => {
                t ? this.Qi1.add(e) : this.Qi1.delete(e), this.dU1(e)
            }, this.Yi1 = () => {
                this.CloseMe(() => {
                    ControllerHolder_1.ControllerHolder.PhantomArenaBattleController
                        .SwitchPhantomArenaBattleViewState(3)
                })
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UILayoutBase],
            [1, UE.UIItem],
            [2, UE.UIButtonComponent],
            [3, UE.UIButtonComponent],
            [4, UE.UIItem]
        ], this.BtnBindInfo = [
            [2, this.qAt],
            [3, this.Xi1]
        ]
    }
    async rU1() {
        this._U1 = new PhantomArenaBattleTips_1.PhantomArenaBattleTips, await this._U1.CreateByActorAsync(this
            .GetItem(4)
            .GetOwner())
    }
    async dAn() {
        this.Layout = new GenericLayout_1.GenericLayout(this.GetLayoutBase(0), this.Ki1, this.GetItem(1)
            ?.GetOwner());
        var e = ModelManager_1.ModelManager.PhantomArenaBattleModel.ReplaceCardData.GetReplaceCardDataList();
        await this.Layout.RefreshByDataAsync(e, !0)
    }
    async OnBeforeStartAsync() {
        await Promise.all([this.rU1(), this.dAn()])
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.ReplaceCardFinish, this.Yi1)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.ReplaceCardFinish, this.Yi1)
    }
    dU1(e) {
        var t;
        this.uU1 !== e && (-1 !== this.uU1 && this.Layout.GetLayoutItemByKey(this.uU1)
            ?.SetSelectState(!1), (t = this.Layout.GetLayoutItemByKey(e)) && (t.SetSelectState(!0), this._U1
                .RefreshTips(t.Card.Data, !1), this._U1.SetTipsActive(!0)), this.uU1 = e)
    }
    cU1() {
        -1 !== this.uU1 && (this.Layout.GetLayoutItemByKey(this.uU1)
            ?.SetSelectState(!1), this.uU1 = -1, this._U1.SetTipsActive(!1))
    }
    GetExtraResourceId(e) {
        return ModelManager_1.ModelManager.PhantomArenaBattleModel.IsOldBvb ? "UiView_CardChage" :
            "UiView_CardChageNew"
    }
}
exports.PhantomArenaChangeCardView = PhantomArenaChangeCardView;
//# sourceMappingURL=PhantomArenaChangeCardView.js.map
