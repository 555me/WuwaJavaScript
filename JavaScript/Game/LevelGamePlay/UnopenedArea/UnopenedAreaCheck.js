"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.UnopenedAreaCheck = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    AreaByAreaId_1 = require("../../../Core/Define/ConfigQuery/AreaByAreaId"),
    BinItem_1 = require("../BinTest/BinItem"),
    FAILURE_COUNT = 7;
class UnopenedAreaCheck {
    constructor() {
        this.IsSplineInit = !1, this.Xwe = 0, this.$we = new Map, this.Ywe = new Map, this.Vj = new Map
    }
    AreaInit(t) {
        for (var [e, i] of t) this.Jwe(e, i);
        0 === t.size && Log_1.Log.CheckInfo() && Log_1.Log.Info("Map", 42, "初始化区域数量为零"), this.Xwe = 0, this
            .IsSplineInit = !0
    }
    AreaStatesChange(t) {
        this.Jwe(t.GRs.p6n, t.GRs.Y4n ?? !1), Log_1.Log.CheckInfo() && Log_1.Log.Info("Map", 42,
            "AreaStatesChange更新区域边界状态", ["AreaState.Proto_AreaId", t.GRs.p6n], ["AreaState.Proto_State", t.GRs
                .Y4n ?? !1
            ])
    }
    Jwe(e, t) {
        var i = AreaByAreaId_1.configAreaByAreaId.GetConfig(e);
        if (i && i.EdgeWallName) {
            const s = i.EdgeWallName + "_C";
            var a = i.MapConfigId,
                i = i.DungeonId;
            if (t) {
                if (this.Ywe.has(s) || this.Ywe.set(s, new Set), this.Ywe.get(s)
                    .has(e) || (this.Ywe.get(s)
                        .add(e), Log_1.Log.CheckInfo() && Log_1.Log.Info("Map", 42, "AreaPathMap区域添加", ["AreaId",
                            e], ["Path", s])), !this.$we.has(s)) {
                    const r = new BinItem_1.BinItem;
                    r.MapId = a, r.DungeonId = i, r.InitCallback = () => {
                        r && r.BinSet && r.TestPoints ? (this.$we.set(s, r), Log_1.Log.CheckInfo() && Log_1.Log
                                .Info("Map", 42, "BinMap添加边界", ["Path", s])) : Log_1.Log.CheckInfo() && Log_1
                            .Log.Info("Map", 42, "BinMap添加边界出错", ["Path", s])
                    }, r.Init(s)
                }
                let t = this.Vj.get(i);
                t || (t = new Set, this.Vj.set(i, t)), t.add(s)
            } else {
                t = this.Ywe.get(s), a = (t?.has(e) && (t.delete(e), Log_1.Log.CheckInfo()) && Log_1.Log.Info("Map",
                    42, "AreaPathMap区域删除", ["AreaId", e], ["Path", s]), t && 0 !== t.size || !this.$we.has(
                    s) || (this.$we.delete(s), Log_1.Log.CheckInfo() && Log_1.Log.Info("Map", 42,
                    "BinMap移除边界", ["Path", s])), this.Vj.get(i));
                a && a.delete(s) && 0 === a.size && this.Vj.delete(i)
            }
        }
    }
    BinTest(t, e, i) {
        if (!this.IsSplineInit || 0 === this.$we.size) return this.Xwe <= FAILURE_COUNT && (this.Xwe++, Log_1.Log
                .CheckInfo() && Log_1.Log.Info("Map", 42, "检测是否进入未开放区域，检测失败", ["IsSplineInit", this
                    .IsSplineInit], ["BinMap.size", this.$we.size]), this.Xwe === FAILURE_COUNT) && Log_1.Log
            .CheckInfo() && Log_1.Log.Info("Map", 42, "检测是否进入未开放区域一直失败，不报Log了"), !0;
        0 !== this.Xwe && (this.Xwe = 0, Log_1.Log.CheckInfo()) && Log_1.Log.Info("Map", 42, "检测是否进入未开放区域，恢复正常检测");
        let a = !1;
        i = this.Vj.get(i);
        if (i && 0 < i.size)
            for (const r of i) {
                var s = this.$we.get(r);
                if (s && (a = !0, s.BinTest(t))) return !0
            }
        if (a) return !1;
        for (const o of this.$we)
            if (e === o[1].MapId && (a = !0, o[1].BinTest(t))) return !0;
        return !a
    }
    Clear() {
        this.IsSplineInit = !1, this.$we.clear()
    }
}
exports.UnopenedAreaCheck = UnopenedAreaCheck;
//# sourceMappingURL=UnopenedAreaCheck.js.map
