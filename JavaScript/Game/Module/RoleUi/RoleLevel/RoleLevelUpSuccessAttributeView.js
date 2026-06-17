"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoleAttributeItem = exports.RoleLevelUpSuccessAttributeView = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../Core/Common/Log"),
    Vector2D_1 = require("../../../../Core/Utils/Math/Vector2D"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    DynScrollView_1 = require("../../Util/ScrollView/DynScrollView"),
    StrengthUpgradeBarItem_1 = require("./StrengthUpgradeBarItem");
class RoleLevelUpSuccessAttributeView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.Pe = void 0, this.Ouo = void 0, this.XHi = void 0, this.h_d = void 0, this
            .l_d = void 0, this.nqe = () => {
                var t = this.Pe.ClickFunction;
                t && t(), this.CloseMe()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIText],
            [2, UE.UIButtonComponent],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIDynScrollViewComponent],
            [7, UE.UIButtonComponent],
            [8, UE.UIItem],
            [9, UE.UIItem],
            [10, UE.UIItem],
            [11, UE.UIItem]
        ], this.BtnBindInfo = [
            [2, this.nqe],
            [7, this.nqe]
        ]
    }
    OnBeforeCreate() {
        void 0 === this.OpenParam ? Log_1.Log.CheckError() && Log_1.Log.Error("Role", 37,
            "RoleLevelUpSuccessAttributeView 打开失败,未传入界面数据") : (this.Pe = this.OpenParam, this.Dbt())
    }
    async OnBeforeStartAsync() {
        this.GetItem(10)
            .SetUIActive(!1), this.GetItem(11)
            .SetUIActive(!1);
        var e = this.Pe.StrengthUpgradeData;
        if (e) {
            let t = this.GetItem(10);
            switch (e.AttributeId) {
                case 1:
                    t = this.GetItem(10);
                    break;
                case 10:
                    t = this.GetItem(11)
            }
            this.XHi = new StrengthUpgradeBarItem_1.StrengthUpgradeBarItem, await this.XHi
                .CreateThenShowByActorAsync(t.GetOwner())
        }
    }
    OnStart() {
        var t = this.GetItem(5),
            t = (this.Ouo = new LevelShowItem, this.Ouo.CreateThenShowByActor(t.GetOwner()), this.Pe
                .WiderScrollView ?? !1),
            t = (this.GetItem(9)
                .SetUIActive(t), this.GetItem(3)
                .SetUIActive(!t), t ? this.GetItem(9) : this.GetItem(3)),
            e = this.GetUIDynScrollViewComponent(6);
        e.RootUIComp.SetWidth(t.GetWidth()), this.GetItem(8)
            .SetWidth(t.GetWidth()), this.l_d = new AttributeSlotDynItem, this.h_d = new DynScrollView_1
            .DynamicScrollView(e, t, this.l_d, () => {
                return new AttributeDynScrollItem
            }), this.h_d.Init()
    }
    OnBeforeShow() {
        this.Refresh()
    }
    OnBeforeDestroy() {
        this.Ouo.Destroy(), this.Ouo = void 0, this.h_d.ClearChildren(), this.h_d = void 0
    }
    Dbt() {
        var t = this.Pe.AudioId;
        t && (t = ConfigManager_1.ConfigManager.AudioConfig.GetAudioPath(t)
            .Path, this.SetAudioEvent(t))
    }
    Refresh() {
        this.RDt(), this.uuo(), this.Fuo(), this.Vuo(), this.Huo(), this.juo()
    }
    uuo() {
        var t = this.Pe.ClickText ?? "Text_BackToView_Text";
        this.GetText(1)
            .ShowTextNew(t)
    }
    RDt() {
        var t = this.Pe.Title ?? "Text_LevelUpSuccessful_Text";
        this.GetText(0)
            .ShowTextNew(t)
    }
    Fuo() {
        var t = this.Pe.LevelInfo;
        void 0 !== t && this.Ouo.Refresh(t.PreUpgradeLv, t.UpgradeLv, t?.FormatStringId, t?.IsMaxLevel), this
            .GetItem(5)
            .SetUIActive(void 0 !== t)
    }
    Vuo() {
        var t = this.Pe.StrengthUpgradeData;
        void 0 !== t && this.XHi.Update(t)
    }
    Huo() {
        void 0 === this.Pe.AttributeInfo || 0 === this.Pe.AttributeInfo.length ? this
            .GetUIDynScrollViewComponent(6)
            .RootUIComp.SetUIActive(!1) : this.h_d.RefreshByData(this.Pe.AttributeInfo)
    }
    juo() {
        this.GetItem(4)
            .SetUIActive(this.Pe.IsShowArrow ?? !1)
    }
}
exports.RoleLevelUpSuccessAttributeView = RoleLevelUpSuccessAttributeView;
class LevelShowItem extends UiPanelBase_1.UiPanelBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIArtText],
            [1, UE.UIArtText],
            [2, UE.UIItem]
        ]
    }
    Refresh(t, e, i, s) {
        this.GetArtText(0)
            .SetText(t.toString()), this.GetArtText(1)
            .SetText(e.toString()), this.GetItem(2)
            .SetUIActive(s ?? !1)
    }
}
class AttributeDynScrollItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.Wuo = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIItem]
        ]
    }
    OnStart() {
        this.Wuo = new RoleAttributeItem, this.Wuo.CreateThenShowByActor(this.GetItem(0)
            .GetOwner())
    }
    OnBeforeDestroy() {}
    Update(t, e) {
        var i;
        t.IsLine ?? !1 ? (this.GetItem(1)
            .SetUIActive(!1), this.GetItem(2)
            .SetUIActive(!1), this.GetItem(0)
            .SetUIActive(!1), (i = this.GetItem(3))
            .SetUIActive(!0), this.GetRootItem()
            .SetHeight(i.GetHeight())) : (this.Wuo.Refresh(t), this.WNe(t.IsNormalBg))
    }
    WNe(t) {
        t = t ?? !0;
        this.GetItem(1)
            .SetUIActive(!t), this.GetItem(2)
            .SetUIActive(t)
    }
    GetUsingItem(t) {
        return this.GetRootItem()
            .GetOwner()
    }
    async Init(t) {
        await super.CreateByActorAsync(t.GetOwner(), void 0, !0)
    }
    ClearItem() {
        this.Destroy()
    }
}
class AttributeSlotDynItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.eqe = void 0
    }
    async Init(t) {
        await super.CreateByActorAsync(t.GetOwner(), void 0, !0)
    }
    GetItemSize(t) {
        void 0 === this.eqe && (this.eqe = Vector2D_1.Vector2D.Create());
        var e = this.GetRootItem();
        return this.eqe.Set(e.GetWidth(), e.GetHeight()), this.eqe.ToUeVector2D(!0)
    }
    ClearItem() {}
}
class RoleAttributeItem extends UiPanelBase_1.UiPanelBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIText],
            [2, UE.UIItem],
            [3, UE.UIText],
            [4, UE.UITexture],
            [5, UE.UIItem]
        ]
    }
    Refresh(t) {
        this.P5e(t.Name), this.Kbe(t.IconPath), this.GetItem(2)
            .SetUIActive(t.ShowArrow ?? !0);
        var e = [this.GetText(3), this.GetText(1)];
        const i = [t.PreText, t.CurText];
        e.forEach((t, e) => {
            this.Kuo(t, i[e])
        }), void 0 !== t.InnerShowBg && this.Quo(t.InnerShowBg)
    }
    Kbe(t) {
        void 0 !== t && this.SetTextureByPath(t, this.GetTexture(4)), this.GetTexture(4)
            .SetUIActive(void 0 !== t)
    }
    P5e(t) {
        void 0 !== t && this.GetText(0)
            .ShowTextNew(t), this.GetText(0)
            .SetUIActive(void 0 !== t)
    }
    Kuo(t, e) {
        void 0 !== e && t.SetText(e), t.SetUIActive(void 0 !== e)
    }
    Quo(t) {
        var e = this.GetItem(5);
        e && e.SetUIActive(t)
    }
}
exports.RoleAttributeItem = RoleAttributeItem;
//# sourceMappingURL=RoleLevelUpSuccessAttributeView.js.map
