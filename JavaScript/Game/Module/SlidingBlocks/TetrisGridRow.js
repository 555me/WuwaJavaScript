"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TetrisGridRow = void 0;
const UE = require("ue"),
    CustomPromise_1 = require("../../../Core/Common/CustomPromise"),
    Log_1 = require("../../../Core/Common/Log"),
    ResourceSystem_1 = require("../../../Core/Resource/ResourceSystem"),
    TimerSystem_1 = require("../../../Core/Timer/TimerSystem"),
    Vector_1 = require("../../../Core/Utils/Math/Vector"),
    StringUtils_1 = require("../../../Core/Utils/StringUtils"),
    TimeUtil_1 = require("../../Common/TimeUtil"),
    EffectSystem_1 = require("../../Effect/EffectSystem"),
    GlobalData_1 = require("../../GlobalData"),
    ItemMaterialManager_1 = require("../../Render/Scene/Item/MaterialController/ItemMaterialManager"),
    SlidingBlocksGlobal_1 = require("./SlidingBlocksGlobal"),
    SlidingBlocksUtil_1 = require("./SlidingBlocksUtil");
class TetrisGridRow {
    constructor(e, t, i) {
        this.GameData = e, this.RowIndex = t, this.RowSize = i, this.PLC = new Map, this.adp = new Map
    }
    Clear() {
        this.PLC.clear()
    }
    AddData(e, t) {
        return this.PLC.set(e, t), !0
    }
    RemoveData(e) {
        return this.PLC.delete(e)
    }
    CheckCanLineClear() {
        return this.PLC.size >= this.RowSize
    }
    async TryExecuteLineClear(e) {
        var t = await this.xup(),
            i = Array.from(this.PLC.keys());
        let r = 0;
        this.adp.clear();
        var s = [];
        for (const c of i) {
            const m = this.PLC.get(c);
            var o = SlidingBlocksGlobal_1.SlidingBlocksGlobal.GetMinoDestroyEffectPath(e.PlayMode),
                o = this.C8p(o, e => {
                    e = ItemMaterialManager_1.ItemMaterialManager.AddMaterialData(m.CubeActor, e);
                    this.adp.set(c, e)
                });
            s.push(o)
        }
        await Promise.all(s), e.CubeDestroyEffect?.IsValid() && (r = e.CubeDestroyEffect.StartTime + e
            .CubeDestroyEffect.LoopTime + e.CubeDestroyEffect.EndTime);
        var a = EffectSystem_1.EffectSystem.GetEffectModel(t);
        if (a && (a = a.StartTime, r = Math.max(r, a)), r) {
            const _ = new CustomPromise_1.CustomPromise;
            TimerSystem_1.TimerSystem.Delay(() => {
                _.SetResult()
            }, r * TimeUtil_1.TimeUtil.InverseMillisecond), await _.Promise
        }
        EffectSystem_1.EffectSystem.StopEffectById(t, "Tetromino.TryExecuteLineClear", !0), Log_1.Log
        .CheckDebug() && Log_1.Log.Debug("SlidingBlocks", 18, "lineClear特效播放完毕");
        for (const u of i) {
            var l = this.PLC.get(u),
                n = this.adp.get(u);
            n && ItemMaterialManager_1.ItemMaterialManager.DisableActorData(n), SlidingBlocksUtil_1
                .SlidingBlocksUtil.DestroyCube(l.CubeActor), this.GameData.RemoveMinoData(l.Coord.X, this.RowIndex,
                    "LineClearFall")
        }
    }
    CheckEmpty() {
        return 0 === this.PLC.size
    }
    async xup() {
        var e = SlidingBlocksGlobal_1.SlidingBlocksGlobal.GetLineClearEffectPath(this.GameData.PlayMode),
            t = SlidingBlocksUtil_1.SlidingBlocksUtil.GetWorldLocationByCoord(this.GameData.GridSize.X / 2, this
                .RowIndex, this.GameData.OriginTransform);
        const i = new CustomPromise_1.CustomPromise;
        t = EffectSystem_1.EffectSystem.SpawnEffect(GlobalData_1.GlobalData.World, new UE.TransformDouble(this
                .GameData.OriginTransform.GetRotation()
                .ToUeQuat(), t.ToUeVector(), Vector_1.Vector.OneVectorDouble), e, "SpawnLineClearEffect",
            void 0, 3, void 0, () => {
                i.SetResult()
            });
        return await i.Promise, Log_1.Log.CheckDebug() && Log_1.Log.Debug("SlidingBlocks", 18, "生成消除特效", ["y", this
            .RowIndex
        ]), t
    }
    async C8p(e, i) {
        if (e && !StringUtils_1.StringUtils.IsBlank(e)) {
            const r = new CustomPromise_1.CustomPromise;
            return ResourceSystem_1.ResourceSystem.LoadAsync(e, UE.ItemMaterialControllerActorData_C, (e, t) => {
                i?.(e), r.SetResult(e)
            }), r.Promise
        }
    }
    DrawDebug(e) {
        for (var [, t] of this.PLC) UE.KismetSystemLibrary.D_DrawDebugString(GlobalData_1.GlobalData.World, t
            .CubeActor.D_K2_GetActorLocation(), `

y:` + t.Coord.Y.toFixed(2), void 0, e)
    }
}
exports.TetrisGridRow = TetrisGridRow;
//# sourceMappingURL=TetrisGridRow.js.map
