"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.Mino = void 0;
const CustomPromise_1 = require("../../../Core/Common/CustomPromise"),
    Log_1 = require("../../../Core/Common/Log"),
    MathCommon_1 = require("../../../Core/Utils/Math/MathCommon"),
    Vector_1 = require("../../../Core/Utils/Math/Vector"),
    Vector2D_1 = require("../../../Core/Utils/Math/Vector2D"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    SlidingBlocksUtil_1 = require("./SlidingBlocksUtil");
class Mino {
    constructor(t, i, e, s) {
        this.StyleName = t, this.Coord = i, this.CubeActor = e, this.Parent = s, this.Id = 0, this.State = 0, this
            .$RC = Vector2D_1.Vector2D.Create(), this.WRC = 0, this.KRC = 0, this.QRC = void 0, this.jye = Vector_1
            .Vector.Create(), this.Id = Mino.XRC, Mino.XRC++
    }
    async TryFall(t) {
        return this.KRC = t, !!this.YRC(0, 1) && (this.State = 1, this.zRC(), this.A4i(), this.QRC =
            new CustomPromise_1.CustomPromise, this.QRC.Promise)
    }
    zRC() {
        this.$RC.Set(this.Coord.X, this.Coord.Y);
        var t = ModelManager_1.ModelManager.SlidingBlocksModel.GameData.SingleCellMoveTime;
        this.WRC = MathCommon_1.MathCommon.Clamp(this.WRC - t, 0, t)
    }
    A4i() {
        ModelManager_1.ModelManager.SlidingBlocksModel.RegisterMinoTick(this)
    }
    l5i() {
        ModelManager_1.ModelManager.SlidingBlocksModel.UnRegisterMinoTick(this)
    }
    OnTick(t) {
        var i;
        1 === this.State && (this.eLC(this.$RC.X, this.$RC.Y + 1) ? EventSystem_1.EventSystem.Emit(EventDefine_1
            .EEventName.SlidingBlockSqueezePlayer) : (this.WRC += t, t = MathCommon_1.MathCommon.Clamp(this
                .WRC / ModelManager_1.ModelManager.SlidingBlocksModel.GameData.SingleCellMoveTime, 0, 1),
            i = MathCommon_1.MathCommon.Lerp(0, 1, t), this.Coord.Y = this.$RC.Y + i, this.JRC(), 1 <= t &&
            (this.zRC(), this.YRC(0, 1) || this.ZRC())))
    }
    YRC(t, i) {
        return !(!t && !i || this.Coord.Y === this.KRC || (t = this.Coord.X + t, i = this.Coord.Y + i,
            ModelManager_1.ModelManager.SlidingBlocksModel.CheckBeyondGrid(t, i)))
    }
    ZRC() {
        this.State = 0, this.WRC = 0, this.l5i(), this.QRC?.SetResult(!0)
    }
    eLC(t, i) {
        var e = ModelManager_1.ModelManager.SlidingBlocksModel;
        return !!e.CheckGridOccupiedUnderPlayer() && (e = e.GameData.PlayerCoord)
            .X === t && e.Y === i
    }
    JRC() {
        var t;
        this.CubeActor?.IsValid() ? (t = ModelManager_1.ModelManager.SlidingBlocksModel.GameData.OriginTransform,
                SlidingBlocksUtil_1.SlidingBlocksUtil.GetWorldLocationByCoord(this.Coord.X, this.Coord.Y, t, this
                    .jye), this.CubeActor.D_K2_SetActorLocation(this.jye.ToUeVector(), !0, void 0, !1)) : Log_1.Log
            .CheckError() && Log_1.Log.Error("SlidingBlocks", 18, "更新Cube坐标失败：CubeActor不存在", ["coordinate", this
                .Coord.X + "," + this.Coord.Y
            ])
    }
}(exports.Mino = Mino)
.XRC = 0;
//# sourceMappingURL=Mino.js.map
