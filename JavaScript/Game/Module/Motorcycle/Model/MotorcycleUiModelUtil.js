"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleUiModelUtil = void 0;
const StringUtils_1 = require("../../../../Core/Utils/StringUtils"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiSceneManager_1 = require("../../UiComponent/UiSceneManager"),
    UiModelUtil_1 = require("../../UiModel/UiModelUtil"),
    MotorcycleDiyDefine_1 = require("../DIY/MotorcycleDiyDefine");
class MotorcycleUiModelUtil {
    static CreateMotor(t = 18) {
        UiSceneManager_1.UiSceneManager.InitMotorSkeletalHandle(t)
    }
    static DestroyMotor() {
        UiSceneManager_1.UiSceneManager.DestroyMotorSkeletalHandle()
    }
    static oGg() {
        var t = UiSceneManager_1.UiSceneManager.GetMotorSkeletalHandle();
        return t && t.Model
    }
    static uNg() {
        return {
            FrameId: ModelManager_1.ModelManager.MotorcycleDiyModel.GetEquippedFrameId(),
            StickerIds: ModelManager_1.ModelManager.MotorcycleDiyModel.GetEquippedStickerIdList(),
            DecorationIds: ModelManager_1.ModelManager.MotorcycleDiyModel.GetEquippedDecorationIdList()
        }
    }
    static IsMotorCreated() {
        return void 0 !== this.oGg()
    }
    static ShowMotor(t) {
        var e = this.oGg();
        e && (UiModelUtil_1.UiModelUtil.SetVisible(e, t), e.CheckGetComponent(37).ShowAllDecoration(t))
    }
    static ShowMotorLoadingIcon(t) {
        var e = this.oGg();
        e && (e = e.CheckGetComponent(3)) && e.SetLoadingActive(t)
    }
    static LoadEquippedMotor(t) {
        var e;
        ModelManager_1.ModelManager.MotorcycleDiyModel.IsEquipDefaultSkin() ? (e = this.uNg(), this.LoadMotorByParam(e, t)) : (e = ModelManager_1.ModelManager.MotorcycleDiyModel.GetEquippedSkinId(), this.LoadMotorBySkinId(e, t))
    }
    static LoadEquippedMotorAndRole(t, e, i) {
        this.oGg().CheckGetComponent(32).SetRoleData(t, e, i), ModelManager_1.ModelManager.MotorcycleDiyModel.IsEquipDefaultSkin() ? (t = this.uNg(), this.LoadMotorByParam(t)) : (e = ModelManager_1.ModelManager.MotorcycleDiyModel.GetEquippedSkinId(), this.LoadMotorBySkinId(e))
    }
    static LoadMotorBySkinId(t, e) {
        var t = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorSkinConfig(t);
        t && (t = {
            FrameId: t.BindFrame,
            StickerIds: t.BindSticker,
            DecorationIds: t.BindDecorations
        }, this.LoadMotorByParam(t, e))
    }
    static LoadMotorByParam(i, a) {
        const r = this.oGg();
        if (r) {
            var o = r.CheckGetComponent(2),
                s = r.CheckGetComponent(1);
            const _ = r.CheckGetComponent(32),
                d = i.FrameId,
                g = i.StickerIds ?? [];
            var n = i.DecorationIds ?? [];
            if (_.GetFrameId() === d) this.aGg(g), this.NFg(n), a?.(r);
            else {
                this.ShowMotor(!1);
                var c, M = [],
                    i = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorFrameConfig(d);
                const h = i?.ModelBuff ?? [],
                    v = i?.ModelAnim ?? "";
                StringUtils_1.StringUtils.IsBlank(v) || M.push(v);
                for (const U of g) 0 < U && (c = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorStickerConfig(U)) && !StringUtils_1.StringUtils.IsBlank(c.MaterialDA) && M.push(c.MaterialDA);
                let e = 1;
                var l = MotorcycleDiyDefine_1.MOTORCYCLE_DIY_DECORATION_PART;
                for (let t = 0; t < l.length; t++) n[t] && e++;
                s.SetTransformByTag("RoleCase");
                let t = 0;
                const f = () => {
                    ++t >= e && (this.Y5g(h), this.TGg(v), this.aGg(g), this.ShowMotor(!0), a?.(r))
                };
                o.LoadModelByModelId(i.ModelId, !0, () => {
                    _.SetFrameId(d), _.SetStickerIdList(g), f()
                }, M), this.NFg(n, f)
            }
        }
    }
    static SetEmptySticker(t) {
        var e;
        t <= 0 || (e = this.oGg()) && (e = e.CheckGetComponent(36)) && e.RemoveStickerMaterial(t)
    }
    static AddMaterialByStickerId(t) {
        var e;
        t <= 0 || (e = this.oGg()) && (e = e.CheckGetComponent(36)) && e.AddStickerMaterial(t)
    }
    static Y5g(t) {
        var e = this.oGg();
        if (e) {
            var i = e.CheckGetComponent(11);
            if (i) {
                i.RemoveAllBuffId();
                for (const a of t) i.AddBuffByBuffId(a)
            }
        }
    }
    static TGg(t) {
        var e, i;
        StringUtils_1.StringUtils.IsBlank(t) || (e = this.oGg()) && (i = e.CheckGetComponent(2), e = e.CheckGetComponent(10)) && i && (i = i.GetLoadedResource(t), e.PlayAnimation(i, !1))
    }
    static aGg(e) {
        var i = MotorcycleDiyDefine_1.MOTORCYCLE_DIY_STICKER_PART;
        for (let t = 0; t < i.length; t++) {
            var a = e[t];
            a ? this.AddMaterialByStickerId(a) : this.SetEmptySticker(i[t])
        }
    }
    static NFg(e, i) {
        var a = MotorcycleDiyDefine_1.MOTORCYCLE_DIY_DECORATION_PART;
        for (let t = 0; t < a.length; t++) {
            var r = e[t];
            r ? this.AddDecoration(r, i) : this.SetEmptyDecoration(a[t])
        }
    }
    static SetEmptyDecoration(t) {
        var e = this.oGg(),
            i = e.CheckGetComponent(32),
            e = e.CheckGetComponent(37);
        i.SetDecorationId(t, 0), e.RemoveDecorationHandle(t)
    }
    static AddDecoration(e, i) {
        var a = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorDecorationConfig(e);
        const r = a.PartId;
        var a = a.ModelId,
            o = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorDecorationPartConfig(r),
            s = this.oGg(),
            n = s.CheckGetComponent(1);
        const c = s.CheckGetComponent(32);
        if (c.IsSameDecorationId(r, e)) i?.();
        else {
            o = o.HangPoints[0], s = s.CheckGetComponent(37);
            let t = s.GetDecorationHandle(r, o);
            s = (t = t || s.AddDecorationHandle(r, o)).Model.CheckGetComponent(38), o = r - 1;
            s.SetAttachActorComponent(n), s.LoadModelByModelId(a, o, !0, () => {
                c.SetDecorationId(r, e), i?.()
            })
        }
    }
    static RefreshRoleInMotor(t, e, i) {
        var a, r = UiSceneManager_1.UiSceneManager.GetMotorSkeletalHandle();
        r && (r = r.Model) && (a = r.CheckGetComponent(34), r = r.CheckGetComponent(32), a) && r && (r.SetRoleData(t, e, i), a.Refresh())
    }
}
exports.MotorcycleUiModelUtil = MotorcycleUiModelUtil;
//# sourceMappingURL=MotorcycleUiModelUtil.js.map