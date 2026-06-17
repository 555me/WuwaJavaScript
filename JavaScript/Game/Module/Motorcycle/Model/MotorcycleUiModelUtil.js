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
    static OGg()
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

        return void 0 !== this.OGg()
    }
    static ShowMotor(t)
    {

        var e = this.OGg();
        e && (UiModelUtil_1.UiModelUtil.SetVisible(e, t), e.CheckGetComponent(40).ShowAllDecoration(t))
    }
    static ShowMotorLoadingIcon(t)
    {

        var e = this.OGg();
        e && (e = e.CheckGetComponent(3)) && e.SetLoadingActive(t)
    }
    static LoadEquippedMotor(t)
    {

        var e;
        ModelManager_1.ModelManager.MotorcycleDiyModel.IsEquipDefaultSkin() ? (e = this.u3g(); this.LoadMotorByParam(e, t)) : (e = ModelManager_1.ModelManager.MotorcycleDiyModel.GetEquippedSkinId(); this.LoadMotorBySkinId(e, t))
    }
    static LoadEquippedMotorAndRole(t, e, i)
    {

        this.OGg().CheckGetComponent(35).SetRoleData(t, e, i), ModelManager_1.ModelManager.MotorcycleDiyModel.IsEquipDefaultSkin() ? (t = this.u3g(); this.LoadMotorByParam(t)) : (e = ModelManager_1.ModelManager.MotorcycleDiyModel.GetEquippedSkinId(); this.LoadMotorBySkinId(e))
    }
    static LoadMotorBySkinId(t, e)
    {

        var t = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorSkinConfig(t);
        t && (t = {

            FrameId: t.BindFrame,
            StickerIds: t.BindSticker,
            DecorationIds: t.BindDecorations
        }; this.LoadMotorByParam(t, e))
    }
    static y_p(t)
    {

        var e;
        i = [0, 0, 0];
        for (const r of t) 0 < r && (e = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorStickerConfig(r)) && (e = e.PartId, -1 !== (e = MotorcycleDiyDefine_1.MOTORCYCLE_DIY_STICKER_PART.indexOf(e))) && (i[e] = r);
        return i
    }
    static S_p(t)
    {

        var e;
        i = ModelManager_1.ModelManager.MotorcycleDiyModel.GetDefaultDecorationIdList();
        for (const r of t) 0 < r && (e = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorDecorationConfig(r)) && (e = e.PartId, -1 !== (e = MotorcycleDiyDefine_1.MOTORCYCLE_DIY_DECORATION_PART.indexOf(e))) && (i[e] = r);
        return i
    }
    static LoadMotorByParam(i, r)
    {

        const a = this.OGg();
        if (a)
        {

            var o = a.CheckGetComponent(2);
            s = a.CheckGetComponent(1);
            const _ = a.CheckGetComponent(35);
            d = i.FrameId;
            g = this.y_p(i.StickerIds ?? []);
            var n = this.S_p(i.DecorationIds ?? []);
            if (_.GetFrameId() === d) this.FGg(g);
            this.BNg(n), r?.(a);
            else
            {

                this.ShowMotor(!1);
                var c;
                M = [];
                i = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorFrameConfig(d);
                const v = i?.ModelBuff ?? [];
                f = i?.ModelAnim ?? "";
                StringUtils_1.StringUtils.IsBlank(f) || M.push(f);
                for (const U of g) 0 < U && (c = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorStickerConfig(U)) && !StringUtils_1.StringUtils.IsBlank(c.MaterialDA) && M.push(c.MaterialDA);
                let e = 1;
                var l = MotorcycleDiyDefine_1.MOTORCYCLE_DIY_DECORATION_PART;
                for (let t = 0; t < l.length; t++) n[t] && e++;
                s.SetTransformByTag("RoleCase");
                let t = 0;
                const h = () =>
                {

                    ++t >= e && (this.L8g(v); this.CFg(f); this.FGg(g); this.ShowMotor(!0), r?.(a))
                };
                o.LoadModelByModelId(i.ModelId, !0, () =>
                {

                    _.SetFrameId(d);
                    _.SetStickerIdList(g), h()
                }, M);
                this.BNg(n, h)
            }
        }
    }
    static SetEmptySticker(t)
    {

        var e;
        t <= 0 || (e = this.OGg()) && (e = e.CheckGetComponent(39)) && e.RemoveStickerMaterial(t)
    }
    static AddMaterialByStickerId(t)
    {

        var e;
        t <= 0 || (e = this.OGg()) && (e = e.CheckGetComponent(39)) && e.AddStickerMaterial(t)
    }
    static L8g(t)
    {

        var e = this.OGg();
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
        StringUtils_1.StringUtils.IsBlank(t) || (e = this.OGg()) && (i = e.CheckGetComponent(2); e = e.CheckGetComponent(10)) && i && (i = i.GetLoadedResource(t), e.PlayAnimation(i, !1))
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

        var e = this.OGg();
        i = e.CheckGetComponent(35);
        e = e.CheckGetComponent(40);
        i.SetDecorationId(t, 0), e.RemoveDecorationHandle(t)
    }
    static AddDecoration(e, i)
    {

        var r = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorDecorationConfig(e);
        const a = r.PartId;
        var r = r.ModelId;
        o = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorDecorationPartConfig(a);
        s = this.OGg();
        n = s.CheckGetComponent(1);
        const c = s.CheckGetComponent(35);
        if (c.IsSameDecorationId(a, e)) i?.();
        else
        {

            o = o.HangPoints[0];
            s = s.CheckGetComponent(40);
            let t = s.GetDecorationHandle(a, o);
            var o = (t = t || s.AddDecorationHandle(a, o)).Model;
            M = o.CheckGetComponent(41);
            M.SetAttachActorComponent(n), M.LoadModelByModelId(r, 0, !0, () =>
            {

                c.SetDecorationId(a, e), i?.()
            }), s.IsMotorModelLoaded() || UiModelUtil_1.UiModelUtil.SetVisible(o, !1)
        }
    }
    static RefreshRoleInMotor(t, e, i)
    {

        var r;
        a = UiSceneManager_1.UiSceneManager.GetMotorSkeletalHandle();
        a && (a = a.Model) && (r = a.CheckGetComponent(37); a = a.CheckGetComponent(35), r) && a && (a.SetRoleData(t, e, i), r.Refresh())
    }
}
exports.MotorcycleUiModelUtil = MotorcycleUiModelUtil;
//# sourceMappingURL=MotorcycleUiModelUtil.js.map
