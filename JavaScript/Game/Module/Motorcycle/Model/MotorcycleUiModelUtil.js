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
    static ClearMotorBuff()
    {
        var t = this.GetMotorModel();
        t && t.CheckGetComponent(11)?.RemoveAllBuffId()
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
    static LoadMotorByParam(t, i)
    {
        const r = this.GetMotorModel();
        if (r)
        {
            var a = r.CheckGetComponent(2);
            o = r.CheckGetComponent(1);
            const _ = r.CheckGetComponent(36);
            d = r.CheckGetComponent(45);
            v = t.FrameId;
            g = this.Lup(t.StickerIds ?? []);
            var s = this.bup(t.DecorationIds ?? []);
            const h = _.NextLoadSeq();
            f = () => _.GetLoadSeq() !== h;
            var t = _.GetRequestedFrameId();
            n = (_.SetRequestedFrameId(v), ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorFrameConfig(v));
            const U = n?.ModelBuff ?? [];
            S = n?.ModelAnim ?? "";
            var e = n?.Wing ?? 0;
            if (d.SetSoarWingId(e); t === v && _.GetFrameId() === v) this.FGg(g);
            this.BNg(s), d.RefreshCurSoarWing(), i?.(r);
            else
            {
                this.ShowMotor(!1);
                var c;
                M = [];
                StringUtils_1.StringUtils.IsBlank(S) || M.push(S);
                for (const u of g) 0 < u && (c = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorStickerConfig(u)) && !StringUtils_1.StringUtils.IsBlank(c.MaterialDA) && M.push(c.MaterialDA);
                let e = 1;
                var l = MotorcycleDiyDefine_1.MOTORCYCLE_DIY_DECORATION_PART;
                for (let t = 0; t < l.length; t++) s[t] && e++;
                o.SetTransformByTag("RoleCase");
                let t = 0;
                const y = () =>
                {
                    f() || ++t >= e && (this.L8g(U); this.CFg(S); this.FGg(g); this.ShowMotor(!0), d.RefreshCurSoarWing(), i?.(r))
                };
                a.LoadModelByModelId(n.ModelId, !0, () =>
                {
                    f() || (_.SetFrameId(v); _.SetStickerIdList(g), y())
                }, M);
                this.BNg(s, y)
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
        o = o.HangPoints[0];
        s = s.CheckGetComponent(41);
        if (c.IsSameDecorationId(a, e))
        {
            const t = s.GetDecorationHandle(a, o);
            M = t?.Model?.CheckGetComponent(42);
            M?.SetAttachActorComponent(n), M?.SetAttachSkinId(c.GetSkinId()), M?.AttachToTarget(), void i?.()
        }
        else
        {
            let t = s.GetDecorationHandle(a, o);
            o = (t = t || s.AddDecorationHandle(a, o)).Model;
            const M = o.CheckGetComponent(42);
            M.SetAttachActorComponent(n);
            M.SetAttachSkinId(c.GetSkinId()), M.LoadModelByModelId(r, 0, !0, () =>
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
