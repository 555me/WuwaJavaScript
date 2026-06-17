"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ActivitySwitchToggleDynamicItem = exports.ActivitySwitchToggle = void 0;
const UE = require("ue"),
    Vector2D_1 = require("../../../../../Core/Utils/Math/Vector2D"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase");
class CategoryToggleItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.OnToggleClickCallBack = void 0, this.Bke = t => {
            this.OnToggleClickCallBack?.(t)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UISprite],
            [2, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.Bke]
        ]
    }
    SetIcon(t) {
        this.SetSpriteByPath(t, this.GetSprite(1), !1)
    }
    GetTabToggle() {
        return this.GetExtendToggle(0)
    }
    SetRedDotState(t) {
        this.GetItem(2)
            ?.SetUIActive(t)
    }
}
class ActivitySwitchToggle extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.Pe = void 0, this.N8e = void 0, this.nAd = void 0, this.Nel = new Map, this
            .Fel = 0, this.BNe = t => {
                var e, i = this.Nel.get(t);
                void 0 !== i && (e = this.Vel(t), this.Nel.set(t, e), i && !e ? this.Hel(!1) : !i && e && this
                    .Hel(!0))
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [1, UE.UIItem],
            [0, UE.UIItem]
        ]
    }
    async Init(t) {
        this.nAd = new CategoryToggleItem, this.nAd.OnToggleClickCallBack = this.sAd.bind(this);
        var e = [];
        e.push(super.CreateThenShowByActorAsync(t.GetOwner(), void 0, !0)), e.push(this.nAd.CreateByActorAsync(
            this.GetItem(0)
            .GetOwner())), await Promise.all(e)
    }
    OnBeforeShow() {
        this.KBl(), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this
            .BNe)
    }
    OnBeforeHide() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.BNe)
    }
    OnBeforeDestroy() {
        this.Pe && (this.Pe = void 0), this.Nel.clear()
    }
    sAd(t) {
        this.N8e?.(this.Pe, this.nAd.GetTabToggle(), t)
    }
    ClearItem() {}
    GetUsingItem(t) {
        return (t.IsLineType ? this.GetItem(1) : this.GetRootItem())
            .GetOwner()
    }
    Update(t, e) {
        (this.Pe = t)
        .IsLineType ? this.mco() : (this.jFi(), this.BindRedDotIds(t.Activities.map(t => t.Id)))
    }
    InitData(t) {
        this.Pe = t
    }
    SetOnToggleClicked(t) {
        this.N8e = t
    }
    mco() {
        this.GetItem(1)
            .SetUIActive(!0), this.nAd?.SetUiActive(!1)
    }
    jFi() {
        this.GetItem(1)
            .SetUIActive(!1), this.nAd?.SetUiActive(!0), this.nAd?.SetIcon(this.Pe.IconPath)
    }
    OnSelected(t) {
        this.nAd?.GetTabToggle()
            .SetToggleStateForce(1, t)
    }
    KBl() {
        for (const t of this.Nel.keys()) this.BNe(t)
    }
    Hel(t) {
        var e = this.Fel;
        t ? this.Fel++ : this.Fel--, (e && !this.Fel || !e && this.Fel) && this.SetRedDotState(0 < this.Fel)
    }
    SetRedDotState(t) {
        this.nAd.SetRedDotState(t)
    }
    Vel(t) {
        return ModelManager_1.ModelManager.ActivityModel.GetActivityRedDotState(t)
    }
    BindRedDotIds(t) {
        this.Nel = new Map, this.Fel = 0;
        for (const i of t) {
            var e = this.Vel(i);
            this.Nel.set(i, e), e && this.Fel++
        }
        this.SetRedDotState(0 < this.Fel)
    }
}
exports.ActivitySwitchToggle = ActivitySwitchToggle;
class ActivitySwitchToggleDynamicItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.eqe = void 0
    }
    async Init(t) {
        await super.CreateByActorAsync(t.GetOwner(), void 0, !0)
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [1, UE.UIItem],
            [0, UE.UIItem]
        ]
    }
    GetItemSize(t) {
        return void 0 === this.eqe && (this.eqe = Vector2D_1.Vector2D.Create()), t.IsLineType ? (t = this
            .GetItem(1), this.eqe.Set(t.GetWidth(), t.GetHeight())) : (t = this.GetRootItem(), this.eqe.Set(
            t.GetWidth(), t.GetHeight())), this.eqe.ToUeVector2D(!0)
    }
    ClearItem() {}
}
exports.ActivitySwitchToggleDynamicItem = ActivitySwitchToggleDynamicItem;
//# sourceMappingURL=ActivitySwitchToggle.js.map
