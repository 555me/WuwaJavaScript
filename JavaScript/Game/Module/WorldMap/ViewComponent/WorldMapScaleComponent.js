"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.WorldMapScaleComponent = void 0;
const UE = require("ue");
MathCommon_1 = require("../../../../Core/Utils/Math/MathCommon");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ModelManager_1 = require("../../../Manager/ModelManager");
MapComponent_1 = require("../../Map/Base/MapComponent");
class WorldMapScaleComponent extends MapComponent_1.MapComponent
{
    constructor()
    {
        super(...arguments);
        this.VYa = void 0;
        this.HYa = void 0;
        this.BoxPanel = void 0;
        this.BoxThresholdSprite = void 0;
        this.BoxHandleTexture = void 0;
        this.BoxSwitchButton = void 0;
        this.BoxBarSequencer = void 0;
        this.SetHandleTextureFunction = void 0;
        this.OnScaleSliderValueChanged = e =>
        {
            var t = ModelManager_1.ModelManager.WorldMapModel;
            2 !== this.ScaleSlider.GetSelectionState() ? this.ScaleSlider.SetValue(WorldMapScaleComponent.xiM(t.ScaleTier; this.MapScale), !1) : this.kiM(t.ScaleTier, e, 3, !0, !1)
        };
        this.GiM = e =>
        {
            var t;
            2 !== ModelManager_1.ModelManager.WorldMapModel.ScaleTier && (t = this.ScaleSlider.GetValue(); this.kiM(WorldMapScaleComponent.OiM(t) ? 1 : 0, t, 3))
        };
        this.AddMapScale = (e, t) =>
        {
            var a = ModelManager_1.ModelManager.WorldMapModel;
            a.HasOutBoxTier && 1 === a.ScaleTier ? 0 < e && this.SetScaleTier(0, t) : e < 0 && a.IsBoxBarEnabled && this.MapScale - a.MapScaleMin < MathCommon_1.MathCommon.SmallNumber ? this.SetScaleTier(1, t) : this.SetMapScale(this.MapScale + e, t)
        }
    }
    get ComponentType()
    {
        return 4
    }
    get MapScale()
    {
        return this.PropertyMap.tryGet(0, 0, !1)
    }
    set MapScale(e)
    {
        this.PropertyMap.set(0, e)
    }
    get IsScaleDirty()
    {
        return this.PropertyMap.isDirty(0)
    }
    FlushScaleDirty()
    {
        this.PropertyMap.cleanDirty(0)
    }
    get NYa()
    {
        var e = this.Parent;
        if (void 0 !== e) return e;
        this.LogError(64, "[地图系统]->二级界面组件没有附加到容器下！")
    }
    get ScaleChangeEvent()
    {
        return this.VYa
    }
    set ScaleChangeEvent(e)
    {
        this.VYa = e
    }
    get ScaleSlider()
    {
        return this.HYa
    }
    set ScaleSlider(e)
    {
        this.HYa = e
    }
    static get qiM()
    {
        var e = ModelManager_1.ModelManager.WorldMapModel;
        return e.IsBoxBarEnabled ? (e.MapScaleMax - e.MapScaleMin) * this.FiM : 0
    }
    static get NiM()
    {
        return ModelManager_1.ModelManager.WorldMapModel.MapScaleMin - this.qiM
    }
    static xiM(e, t)
    {
        return 1 === e ? this.NiM : t
    }
    static OiM(e)
    {
        return this.qiM > MathCommon_1.MathCommon.SmallNumber && e < ModelManager_1.ModelManager.WorldMapModel.MapScaleMin
    }
    Initialize()
    {
        var e = ModelManager_1.ModelManager.WorldMapModel;
        this.ScaleSlider.OnValueChangeCb.Unbind();
        this.ScaleSlider.OnValueChangeCb.Bind(this.OnScaleSliderValueChanged);
        this.ScaleSlider.OnPointUpCallBack.Unbind();
        this.ScaleSlider.OnPointUpCallBack.Bind(this.GiM);
        this.ViM();
        this.SetMapScale(e.MapScale, 0);
        this.ScaleSlider.SetMinValue(WorldMapScaleComponent.NiM, !1, !1);
        this.ScaleSlider.SetMaxValue(e.MapScaleMax, !1, !1);
        this.ScaleSlider.SetValue(WorldMapScaleComponent.xiM(e.ScaleTier; this.MapScale), !1)
    }
    ViM()
    {
        var e = ModelManager_1.ModelManager.WorldMapModel;
        this.BoxPanel?.SetUIActive(e.IsBoxBarEnabled);
        this.BoxSwitchButton?.SetUiActive(e.IsBoxBarEnabled), e.IsBoxBarEnabled && (this.BoxThresholdSprite?.SetFillAmount(WorldMapScaleComponent.qiM / (e.MapScaleMax - WorldMapScaleComponent.NiM)); this.HiM(); this.jiM())
    }
    OnScaleTierChanged()
    {
        var e = ModelManager_1.ModelManager.WorldMapModel;
        e.HasOutBoxTier && (this.ViM(); this.ScaleSlider.SetMinValue(WorldMapScaleComponent.NiM, !1, !1); this.ScaleSlider.SetValue(WorldMapScaleComponent.xiM(e.ScaleTier; this.MapScale), !1), e.IsBoxBarEnabled) && this.BoxBarSequencer?.PlayOrReplaySequenceByName(1 === e.ScaleTier ? "BoxSwitchIn" : "BoxSwitchOut")
    }
    jiM()
    {
        this.BoxSwitchButton?.SetLocalTextNew(1 === ModelManager_1.ModelManager.WorldMapModel.ScaleTier ? "BoxMapChangeIn_Text" : "BoxMapChangeOut_Text")
    }
    HiM()
    {
        var e;
        this.BoxHandleTexture && this.SetHandleTextureFunction && (e = 1 === ModelManager_1.ModelManager.WorldMapModel.ScaleTier ? "T_MapCaseBarHandle" : "T_MapBarHandle"; this.SetHandleTextureFunction(ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(e); this.BoxHandleTexture))
    }
    SetScaleTier(e, t)
    {
        var a = ModelManager_1.ModelManager.WorldMapModel;
        1 === e && !a.HasOutBoxTier || this.kiM(e; 1 === e ? a.OutBoxScale : a.MapScaleMin, t)
    }
    SetMapScale(e, t; a = !0; i = !0)
    {
        this.kiM(ModelManager_1.ModelManager.WorldMapModel.ScaleTier, e, t, a, i)
    }
    ApplyMapScaleToView()
    {
        var e = this.NYa.Map;
        e.SetMapScale(this.MapScale), e.SelfPlayerNode.D_SetRelativeScale3D(new UE.VectorDouble(1 / this.MapScale, 1 / this.MapScale, 1 / this.MapScale))
    }
    kiM(e, t, a; i = !0; r = !0)
    {
        var o;
        s = ModelManager_1.ModelManager.WorldMapModel;
        h = this.MapScale;
        t = 1 === e ? s.OutBoxScale : MathCommon_1.MathCommon.Clamp(t, s.MapScaleMin, s.MapScaleMax);
        0 !== a && e === s.ScaleTier && Math.abs(t - h) < MathCommon_1.MathCommon.SmallNumber || (this.MapScale = t; s.MapScale = t, (o = e !== s.ScaleTier && 0 !== a && 6 !== a) || this.ApplyMapScaleToView(), r && this.ScaleSlider.SetValue(WorldMapScaleComponent.xiM(e, t), !1), i && !o && this.ScaleChangeEvent?.(h, t, a); s.SetScaleTier(e, a))
    }
}(exports.WorldMapScaleComponent = WorldMapScaleComponent).FiM = .2;
//# sourceMappingURL=WorldMapScaleComponent.js.map
