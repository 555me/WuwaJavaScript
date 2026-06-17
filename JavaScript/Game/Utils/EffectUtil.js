"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.EffectUtil = void 0;
const UE = require("ue"),
    Log_1 = require("../../Core/Common/Log"),
    EffectConfigById_1 = require("../../Core/Define/ConfigQuery/EffectConfigById"),
    DataTableUtil_1 = require("../../Core/Utils/DataTableUtil"),
    EventDefine_1 = require("../Common/Event/EventDefine"),
    EventSystem_1 = require("../Common/Event/EventSystem"),
    EffectSystem_1 = require("../Effect/EffectSystem"),
    GlobalData_1 = require("../GlobalData"),
    ModelManager_1 = require("../Manager/ModelManager");
class EffectUtil {
    static GetEffectPath(e) {
        return EffectConfigById_1.configEffectConfigById.GetConfig(e)
            .Path
    }
    static SpawnUiEffect(e, t, f = new UE.TransformDouble, i) {
        e = EffectUtil.GetEffectPath(e);
        return EffectSystem_1.EffectSystem.SpawnEffect(GlobalData_1.GlobalData.World, f, e, t, void 0, 1)
    }
    static GetPreviewReplaceEffectPath(e) {
        var t = e,
            f = (UE.KuroEditorUtilityLibrary.GetAssetViewerSettings()
                ?.Profiles.Get(0))
            ?.EffectReplaceDataTable;
        if (f) {
            f = DataTableUtil_1.DataTableUtil.GetDataTableAllRowFromTable(f);
            if (f.length)
                for (const n of f) {
                    var i = n.NewEffect?.ToAssetPathName();
                    if (i?.length && "None" !== i)
                        if (n.OldEffect?.ToAssetPathName() === t) return Log_1.Log.CheckDebug() && Log_1.Log.Debug(
                            "Audio", 4, "[Game.AnimNotify]预览找到替换列表的资源，替换为", ["NewPath", i]), i
                }
        }
        return e
    }
    static RefreshAdditionTimeScale(e, t) {
        t?.Valid && (t = t.GetTopForeverTimeScaleConfig(0)) && EffectSystem_1.EffectSystem.SetAdditionTimeScale(t
            .SourceType, e, t.TimeDilation)
    }
    static SetEffectTimeScale(e, t, f, i = 0) {
        var n = t.FreezeTimeScale;
        EffectSystem_1.EffectSystem.SetTimeScale(e, n * f, !0), 0 === i ? EffectUtil.RefreshAdditionTimeScale(e,
            t) : (n = ModelManager_1.ModelManager.CharacterModel?.InverseSelfCenteredTimeDilation ?? 1,
                EffectSystem_1.EffectSystem.SetAdditionTimeScale(15, e, n))
    }
    static SetAdditionalEffectTimeScaleByEntity(e, t) {
        var f;
        e?.Valid && (f = e.Entity.GetComponent(136))
            ?.Valid && EffectUtil.SetEffectTimeScale(t, f, e.Entity.TimeDilation)
    }
    static ListenForeverTimeScale(e, t) {
        const f = () => {
                EffectSystem_1.EffectSystem.IsValid(e) && EffectUtil.RefreshAdditionTimeScale(e, t)
            },
            i = t.Entity;
        EventSystem_1.EventSystem.AddWithTarget(i, EventDefine_1.EEventName.OnForeverTimeDilationAdd, f),
            EventSystem_1.EventSystem.AddWithTarget(i, EventDefine_1.EEventName.OnForeverTimeDilationRemove, f),
            EffectSystem_1.EffectSystem.AddFinishCallback(e, e => {
                i.Valid && (EventSystem_1.EventSystem.HasWithTarget(i, EventDefine_1.EEventName
                            .OnForeverTimeDilationAdd, f) && EventSystem_1.EventSystem.RemoveWithTarget(i,
                            EventDefine_1.EEventName.OnForeverTimeDilationAdd, f), EventSystem_1.EventSystem
                        .HasWithTarget(i, EventDefine_1.EEventName.OnForeverTimeDilationRemove, f)) &&
                    EventSystem_1.EventSystem.RemoveWithTarget(i, EventDefine_1.EEventName
                        .OnForeverTimeDilationRemove, f)
            })
    }
}
exports.EffectUtil = EffectUtil;
//# sourceMappingURL=EffectUtil.js.map
