"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MotorcycleUiModelUtil = void 0;
const StringUtils_1 = require("../../../../Core/Utils/StringUtils");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ModelManager_1 = require("../../../Manager/ModelManager");
UiSceneManager_1 = require("../../UiComponent/UiSceneManager");
UiModelUtil_1 = require("../../UiModel/UiModelUtil");
MotorcycleDiyDefine_1 = require("../DIY/MotorcycleDiyDefine");
class MotorcycleUiModelUtil
{
    static CreateMotor(t = 18)
    {
        UiSceneManager_1.UiSceneManager.InitMotorSkeletalHandle(t)
    }
    static DestroyMotor()
    {
        UiSceneManager_1.UiSceneManager.DestroyMotorSkeletalHandle()
    }
    static GetMotorModel()
    {
        var t = UiSceneManager_1.UiSceneManager.GetMotorSkeletalHandle();
        return t && t.Model
    }
    static u3g()
    {
        return {
            FrameId: ModelManager_1.ModelManager.MotorcycleDiyModel.GetEquippedFrameId(),
            StickerIds: ModelManager_1.ModelManager.MotorcycleDiyModel.GetEquippedStickerIdList(),
            DecorationIds: ModelManager_1.ModelManager.MotorcycleDiyModel.GetEquippedDecorationIdList()
        }
    }
    static IsMotorCreated()
    {
        return void 0 !== this.GetMotorModel()
    }
    static ShowMotor(t)
    {
        var e = this.GetMotorModel();
        e && (UiModelUtil_1.UiModelUtil.SetVisible(e, t), e.CheckGetComponent(41).ShowAllDecoration(t), e.CheckGetComponent(45).TrySetActive(t))
    }
    static SetSoarWingEnabled(t)
    {
        var e = this.GetMotorModel();
        e && (e = e.CheckGetComponent(45)) && e.SetCanShowSoarWing(t)
    }
    static ShowMotorLoadingIcon(t)
    {
        var e = this.GetMotorModel();
        e && (e = e.CheckGetComponent(3)) && e.SetLoadingActive(t)
    }
    static LoadEquippedMotor(t)
    {
        var e = this.u3g();
        this.LoadMotorByParam(e, t)
    }
    static LoadEquippedMotorAndRole(t, e, i)
    {
        this.GetMotorModel().CheckGetComponent(36).SetRoleData(t, e, i);
        t = this.u3g();
        this.LoadMotorByParam(t)
    }
    static LoadMotorBySkinId(t, e)
    {
        var i, r;
        t = ModelManager_1.ModelManager.MotorcycleDiyModel.GetSkinSuitRecord(t);
        t && (i = t.FrameId; r = t.StickerIds; t = t.DecorateIds; this.LoadMotorByParam(
        {
            FrameId: i,
            StickerIds: r,
            DecorationIds: t
        }, e))
    }
    static Lup(t)
    {
        var e;
        i = [0, 0, 0];
        for (const r of t) 0 < r && (e = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorStickerConfig(r)) && (e = e.PartId, -1 !== (e = MotorcycleDiyDefine_1.MOTORCYCLE_DIY_STICKER_PART.indexOf(e))) && (i[e] = r);
        return i
    }
    static bup(t)
    {
        var e;
        i = ModelManager_1.ModelManager.MotorcycleDiyModel.GetDefaultDecorationIdList();
        for (const r of t) 0 < r && (e = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorDecorationConfig(r)) && (e = e.PartId, -1 !== (e = MotorcycleDiyDefine_1.MOTORCYCLE_DIY_DECORATION_PART.indexOf(e))) && (i[e] = r);
        return i
    }
    static LoadMotorByParam(i, r)
    {
        const a = this.GetMotorModel();
        if (a)
        {
            var o = a.CheckGetComponent(2);
            s = a.CheckGetComponent(1);
            const _ = a.CheckGetComponent(36);
            d = a.CheckGetComponent(45);
            v = i.FrameId;
            g = this.Lup(i.StickerIds ?? []);
            var n = this.bup(i.DecorationIds ?? []);
            i = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorFrameConfig(v);
            const h = i?.ModelBuff ?? [];
            f = i?.ModelAnim ?? "";
            var t = i?.Wing ?? 0;
            if (d.SetSoarWingId(t); _.GetFrameId() === v) this.FGg(g);
            this.BNg(n), d.RefreshCurSoarWing(), r?.(a);
            else
            {
                this.ShowMotor(!1);
                var c;
                M = [];
                StringUtils_1.StringUtils.IsBlank(f) || M.push(f);
                for (const S of g) 0 < S && (c = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorStickerConfig(S)) && !StringUtils_1.StringUtils.IsBlank(c.MaterialDA) && M.push(c.MaterialDA);
                let e = 1;
                var l = MotorcycleDiyDefine_1.MOTORCYCLE_DIY_DECORATION_PART;
                for (let t = 0; t < l.length; t++) n[t] && e++;
                s.SetTransformByTag("RoleCase");
                let t = 0;
                const U = () =>
                {
                    ++t >= e && (this.L8g(h); this.CFg(f); this.FGg(g); this.ShowMotor(!0), d.RefreshCurSoarWing(), r?.(a))
                };
                o.LoadModelByModelId(i.ModelId, !0, () =>
                {
                    _.SetFrameId(v);
                    _.SetStickerIdList(g), U()
                }, M);
                this.BNg(n, U)
            }
        }
    }
    static SetEmptySticker(t)
    {
        var e;
        t <= 0 || (e = this.GetMotorModel()) && (e = e.CheckGetComponent(40)) && e.RemoveStickerMaterial(t)
    }
    static AddMaterialByStickerId(t)
    {
        var e;
        t <= 0 || (e = this.GetMotorModel()) && (e = e.CheckGetComponent(40)) && e.AddStickerMaterial(t)
    }
    static L8g(t)
    {
        var e = this.GetMotorModel();
        if (e)
        {
            var i = e.CheckGetComponent(11);
            if (i)
            {
                i.RemoveAllBuffId();
                for (const r of t) i.AddBuffByBuffId(r)
            }
        }
    }
    static CFg(t)
    {
        var e, i;
        StringUtils_1.StringUtils.IsBlank(t) || (e = this.GetMotorModel()) && (i = e.CheckGetComponent(2); e = e.CheckGetComponent(10)) && i && (i = i.GetLoadedResource(t), e.PlayAnimation(i, !1))
    }
    static FGg(e)
    {
        var i = MotorcycleDiyDefine_1.MOTORCYCLE_DIY_STICKER_PART;
        for (let t = 0; t < i.length; t++)
        {
            var r = e[t];
            r ? this.AddMaterialByStickerId(r) : this.SetEmptySticker(i[t])
        }
    }
    static BNg(e, i)
    {
        var r = MotorcycleDiyDefine_1.MOTORCYCLE_DIY_DECORATION_PART;
        for (let t = 0; t < r.length; t++)
        {
            var a = e[t];
            a ? this.AddDecoration(a, i) : this.SetEmptyDecoration(r[t])
        }
    }
    static SetEmptyDecoration(t)
    {
        var e = this.GetMotorModel();
        i = e.CheckGetComponent(36);
        e = e.CheckGetComponent(41);
        i.SetDecorationId(t, 0), e.RemoveDecorationHandle(t)
    }
    static AddDecoration(e, i)
    {
        var r = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorDecorationConfig(e);
        const a = r.PartId;
        var r = r.ModelId;
        o = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorDecorationPartConfig(a);
        s = this.GetMotorModel();
        n = s.CheckGetComponent(1);
        const c = s.CheckGetComponent(36);
        if (c.IsSameDecorationId(a, e)) i?.();
        else
        {
            o = o.HangPoints[0];
            s = s.CheckGetComponent(41);
            let t = s.GetDecorationHandle(a, o);
            var o = (t = t || s.AddDecorationHandle(a, o)).Model;
            M = o.CheckGetComponent(42);
            M.SetAttachActorComponent(n), M.LoadModelByModelId(r, 0, !0, () =>
            {
                c.SetDecorationId(a, e), i?.()
            }), s.IsMotorModelLoaded() || UiModelUtil_1.UiModelUtil.SetVisible(o, !1)
        }
    }
    static InitAutoRotateParam(t = 1; e = 1; i = !0)
    {
        var r = this.GetMotorModel();
        r && (r = r.CheckGetComponent(9)) && r.SetRotateParam(1e3 * t, e, i)
    }
    static SetAutoRotate(t)
    {
        var e = this.GetMotorModel();
        e && (e = e.CheckGetComponent(9)) && (t ? e.StartRotate() : e.StopRotate())
    }
    static RefreshRoleInMotor(t, e, i)
    {
        var r;
        a = UiSceneManager_1.UiSceneManager.GetMotorSkeletalHandle();
        a && (a = a.Model) && (r = a.CheckGetComponent(38); a = a.CheckGetComponent(36), r) && a && (a.SetRoleData(t, e, i), r.Refresh())
    }
}
exports.MotorcycleUiModelUtil = MotorcycleUiModelUtil;
//# sourceMappingURL=MotorcycleUiModelUtil.js.map
