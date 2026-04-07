"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PinballItemView = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../../../Core/Common/Log"),
    ConfigManager_1 = require("../../../../../../Manager/ConfigManager"),
    UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase"),
    LongPressButtonItem_1 = require("../../../../../Common/Button/LongPressButtonItem"),
    LguiUtil_1 = require("../../../../../Util/LguiUtil"),
    PinballItemGridLockComponent_1 = require("./ItemComponent/PinballItemGridLockComponent"),
    PinballItemGridReduceBtnComponent_1 = require("./ItemComponent/PinballItemGridReduceBtnComponent"),
    PinballItemGridRoleBdComponent_1 = require("./ItemComponent/PinballItemGridRoleBdComponent"),
    PinballItemGridRoleClassComponent_1 = require("./ItemComponent/PinballItemGridRoleClassComponent"),
    PinballItemGridRoleHeadComponent_1 = require("./ItemComponent/PinballItemGridRoleHeadComponent"),
    PinballItemGridRoleNumberComponent_1 = require("./ItemComponent/PinballItemGridRoleNumberComponent"),
    PinballItemGridRoleRecommendComponent_1 = require("./ItemComponent/PinballItemGridRoleRecommendComponent"),
    PinballItemGridUnavailableWeaponComponent_1 = require("./ItemComponent/PinballItemGridUnavailableWeaponComponent"),
    qualityColorListMap = new Map([
        [1, ["5B9D94FF", "94C5B2FF", "FFFCE7FF", "5B9D94FF"]],
        [2, ["6B8BBEFF", "8EB7DEFF", "FFFCE7FF", "6B8BBEFF"]],
        [3, ["9232F5FF", "B695D8FF", "FFFCE7FF", "9232F5FF"]],
        [4, ["E47C62FF", "F7C95AFF", "FFFCE7FF", "E47C62FF"]],
        [5, ["D80C59FF", "FF5D65FF", "FFFCE7FF", "D80C59FF"]]
    ]),
    roleColorList = ["D1AA78FF", "FEF6E1FF", "FFFFFFFF", "DCAF88FF"],
    COMMON_SPRITE_QUALITY_PATH = "/Game/Aki/UI/UIResources/UiActivity/Atlas/Activity33/CatapultStory/ComItem/SP_ComItemBg3.SP_ComItemBg3",
    ROLE_SPRITE_QUALITY_PATH = "/Game/Aki/UI/UIResources/UiActivity/Atlas/Activity33/CatapultStory/ComItem/SP_ComItemBg3Role.SP_ComItemBg3Role",
    MAX_QUALITY_ID = 5;
class PinballItemView extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.Data = void 0, this.TPC = [], this.LongPressButton = void 0, this.swt = void 0, this.LPt = void 0, this.rEd = void 0, this.yPt = void 0, this.IPt = void 0, this.TPt = void 0, this.DPt = void 0, this.RPt = void 0, this.hwt = void 0, this.CPt = new Set, this.mPt = new Map, this.RYu = (t, i) => {
            i ? this.CPt.add(t) : this.CPt.delete(t)
        }, this.PPt = t => {
            this.OnExtendToggleStateChanged(t), this.rEd && this.rEd({
                View: this,
                State: t,
                Data: this.Data
            })
        }, this.Lke = () => !this.LPt || this.LPt({
            View: this,
            State: this.GetItemToggle().GetToggleState(),
            Data: this.Data
        }), this.OnClickedReduceButton = () => {
            var t;
            this.swt && (t = {
                View: this,
                Data: this.Data
            }, this.swt(t))
        }, this.OnLongPressActivate = t => {
            this.DPt && this.DPt(t, this, this.Data)
        }, this.CanItemLongPressClick = () => !this.RPt || this.RPt(this, this.Data), this.UPt = () => {
            var t;
            this.yPt && (t = {
                View: this,
                State: this.GetItemToggle().GetToggleState(),
                Data: this.Data
            }, this.yPt(t))
        }, this.APt = () => {
            var t;
            this.IPt && (t = {
                View: this,
                State: this.GetItemToggle().GetToggleState(),
                Data: this.Data
            }, this.IPt(t)), this.TPt && (t = {
                View: this,
                State: this.GetItemToggle().GetToggleState(),
                Data: this.Data
            }, this.TPt(t))
        }, this.lwt = t => {
            this.hwt && this.hwt(t, this, this.Data)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UISprite],
            [2, UE.UISprite],
            [3, UE.UISprite],
            [4, UE.UISprite],
            [5, UE.UISprite],
            [6, UE.UITexture],
            [7, UE.UIText],
            [8, UE.UIItem]
        ]
    }
    OnStart() {
        this.TPC = [this.GetSprite(1), this.GetSprite(2), this.GetSprite(3), this.GetSprite(4)], this.RPC(), this.LongPressButton = new LongPressButtonItem_1.LongPressButtonItem, this.LongPressButton.Initialize(this.GetItemToggle(), this.OnLongPressActivate, this.UPt, this.APt), this.LongPressButton.SetTickConditionDelegate(this.CanItemLongPressClick)
    }
    OnBeforeDestroy() {
        this.LPC(), this.LongPressButton?.Clear(), this.LongPressButton = void 0
    }
    async Apply(t) {
        switch (this.oEd(), (this.Data = t).Type) {
            case 0:
                await this.ApplyTypeWeapon(t);
                break;
            case 1:
                await this.ApplyTypeRole(t);
                break;
            case 2:
                this.ApplyTypeItem(t);
                break;
            case 3:
                this.ApplyTypeMonster(t)
        }
        this.RefreshComponentVisible()
    }
    ApplyTypeItem(t) {
        this.ApplyBase();
        var i = ConfigManager_1.ConfigManager.ItemConfig?.GetConfig(t.Item[0].ItemId);
        i && (this.TrySetTextureByPath(i.Icon, this.GetTexture(6)), this.RefreshTxt(t.Item[1].toString()), (t = qualityColorListMap.get(i.QualityId)) ? (this.RefreshColor(t), this.RefreshRainbow(i.QualityId === MAX_QUALITY_ID)) : Log_1.Log.CheckError() && Log_1.Log.Error("PinballBattle", 87, "没有对应品质颜色列表", ["qualityId", i.QualityId]))
    }
    async ApplyTypeRole(t) {
        this.ApplyBase();
        var i = ConfigManager_1.ConfigManager.PinballConfig.GetPinballRoleConfigById(t.Id);
        if (i) {
            if (this.TrySetTextureByPath(i.BigIcon, this.GetTexture(6)), t.BottomPlainText) this.RefreshTxt(t.BottomPlainText);
            else if (t.BottomText) this.RefreshTxtByTableTextArgNew(t.BottomText);
            else {
                var e = ConfigManager_1.ConfigManager.RoleConfig?.GetRoleConfig(i.RoleId);
                if (!e) return void(Log_1.Log.CheckError() && Log_1.Log.Error("PinballBattle", 87, "角色表角色配置不存在", ["RoleId", i.RoleId]));
                this.RefreshTxtByTextId(e.Name)
            }
            this.TrySetSpriteByPath(ROLE_SPRITE_QUALITY_PATH, this.GetSprite(3), !1), this.RefreshColor(roleColorList);
            var i = [],
                e = t.IsRecommend ?? !1,
                s = void 0 !== t.BdId && 0 < t.BdId,
                o = void 0 !== t.ClassId && 0 < t.ClassId,
                n = t.IsLocked ?? !1,
                a = t.IsUnavailable ?? !1;
            i.push(this.RefreshComponent(PinballItemGridRoleRecommendComponent_1.PinballItemGridRoleRecommendComponent, e, e)), i.push(this.RefreshComponent(PinballItemGridRoleBdComponent_1.PinballItemGridRoleBdComponent, s, t.BdId)), i.push(this.RefreshComponent(PinballItemGridRoleClassComponent_1.PinballItemGridRoleClassComponent, o, t.ClassId)), i.push(this.RefreshComponent(PinballItemGridLockComponent_1.PinballItemGridLockComponent, n, t.IsLocked)), i.push(this.RefreshComponent(PinballItemGridUnavailableWeaponComponent_1.PinballItemGridUnavailableWeaponComponent, a, a)), await Promise.all(i)
        } else Log_1.Log.CheckError() && Log_1.Log.Error("PinballBattle", 87, "星弹奇游角色配置不存在", ["RoleId", t.Id])
    }
    async ApplyTypeWeapon(t) {
        this.ApplyBase();
        var i, e, s, o, n = ConfigManager_1.ConfigManager.PinballConfig?.GetPinballWeaponConfigById(t.Id);
        n ? (this.TrySetTextureByPath(n.Icon, this.GetTexture(6)), (e = qualityColorListMap.get(n.QualityId)) ? (this.TrySetTextureByPath(n.Icon, this.GetTexture(6)), this.RefreshColor(e), this.RefreshRainbow(n.QualityId === MAX_QUALITY_ID), this.RefreshTxtByTextId(n.Name), e = t.IsUnavailable ?? !1, s = t.IsLocked ?? !1, o = void 0 !== t.RoleId && 0 < t.RoleId, (i = []).push(this.RefreshComponent(PinballItemGridUnavailableWeaponComponent_1.PinballItemGridUnavailableWeaponComponent, e, e)), i.push(this.RefreshComponent(PinballItemGridLockComponent_1.PinballItemGridLockComponent, s, s)), i.push(this.RefreshComponent(PinballItemGridRoleHeadComponent_1.PinballItemGridRoleHeadComponent, o, t.RoleId)), i.push(this.RefreshReduceBtnComponent(t.NeedReduceBtn ?? !1)), await Promise.all(i)) : Log_1.Log.CheckError() && Log_1.Log.Error("PinballBattle", 87, "没有对应品质颜色列表", ["qualityId", n.QualityId])) : Log_1.Log.CheckError() && Log_1.Log.Error("PinballBattle", 87, "没有对应武器配置", ["id", t.Id])
    }
    ApplyTypeMonster(t) {
        this.ApplyBase();
        var i = ConfigManager_1.ConfigManager.PinballConfig?.GetPinballMonsterTypeConfigById(t.Id);
        if (i) {
            let t = 1;
            switch (i.RiskType) {
                case 1:
                    t = 3;
                    break;
                case 2:
                    t = 4;
                    break;
                case 3:
                    t = 5
            }
            this.RefreshColor(qualityColorListMap.get(t)), this.RefreshRainbow(!1), this.RefreshTxtByTextId(i.Name), this.TrySetTextureByPath(i.Icon, this.GetTexture(6))
        } else Log_1.Log.CheckError() && Log_1.Log.Error("PinballBattle", 87, "没有对应怪物配置", ["id", t.Id])
    }
    ApplyBase() {
        this.TrySetSpriteByPath(COMMON_SPRITE_QUALITY_PATH, this.GetSprite(3), !1), this.RefreshRainbow(!1)
    }
    RefreshColor(i) {
        for (let t = 0; t < i.length; t++) this.TPC[t].SetColor(UE.Color.FromHex(i[t]))
    }
    RefreshRainbow(t) {
        this.GetSprite(5).SetUIActive(t)
    }
    RefreshTxt(t) {
        this.GetText(7)?.SetText(t)
    }
    RefreshTxtByTextId(t) {
        LguiUtil_1.LguiUtil.TrySetLocalTextNew(this.GetText(7), t)
    }
    RefreshTxtByTableTextArgNew(t) {
        LguiUtil_1.LguiUtil.TrySetLocalTextNew(this.GetText(7), t.TextKey, ...t.Params)
    }
    async RefreshComponent(t, i, ...e) {
        let s = this.bPC(t);
        return (s = !s && i ? await this.Pqo(t) : s) && s.Refresh(...e), s
    }
    bPC(t) {
        t = this.mPt.get(t);
        if (t) return t
    }
    async Pqo(t) {
        var i = this.mPt.get(t);
        return i || ((i = new t).OnComponentVisibleChanged = this.RYu, this.mPt.set(t, i), await i.CreateByResourceIdAsync(i.GetResourceId(), this.GetItem(8))), i
    }
    oEd() {
        this.CPt.clear()
    }
    RefreshComponentVisible() {
        for (const t of this.mPt.values()) this.CPt.has(t) || t.SetActive(!1)
    }
    async RefreshReduceBtnComponent(t) {
        var i = await this.RefreshComponent(PinballItemGridReduceBtnComponent_1.PinballItemGridReduceBtnComponent, t, t);
        i && (t ? (i.BindReduceButtonCallback(this.OnClickedReduceButton), i.BindLongPressCallback(this.lwt)) : (i.UnBindReduceButtonCallback(), i.UnBindLongPressCallback()))
    }
    async RefreshFormationNumberComponent(t, i = 0) {
        await this.RefreshComponent(PinballItemGridRoleNumberComponent_1.PinballItemGridRoleNumberComponent, t, i)
    }
    GetItemToggle() {
        return this.GetExtendToggle(0)
    }
    RPC() {
        var t = this.GetItemToggle();
        t && (t.OnStateChange.Add(this.PPt), t.CanExecuteChange.Bind(this.Lke))
    }
    LPC() {
        var t = this.GetItemToggle();
        t && (t.OnStateChange.Remove(this.PPt), t.CanExecuteChange.Unbind())
    }
    OnExtendToggleStateChanged(t) {}
    BindOnStateChangeCallback(t) {
        this.rEd = t
    }
    UnBindOnStateChangeCallback() {
        this.rEd = void 0
    }
    BindOnCanExecuteChangeCallback(t) {
        this.LPt = t
    }
    BindReduceButtonCallback(t) {
        this.swt = t
    }
    UnBindReduceButtonCallback() {
        this.swt = void 0
    }
    BindLongPress(t, i, e) {
        this.LongPressButton?.Deactivate(), this.LongPressButton?.Activate(t), this.DPt = i, this.RPt = e
    }
    UnBindLongPress() {
        this.DPt = void 0, this.RPt = void 0
    }
    BindReduceLongPress(t) {
        this.hwt = t
    }
    UnBindReduceLongPress() {
        this.hwt = void 0
    }
    BindOnExtendToggleClicked(t) {
        this.TPt = t
    }
    UnBindOnExtendToggleClicked() {
        this.TPt = void 0
    }
}
exports.PinballItemView = PinballItemView;
//# sourceMappingURL=PinballItemView.js.map