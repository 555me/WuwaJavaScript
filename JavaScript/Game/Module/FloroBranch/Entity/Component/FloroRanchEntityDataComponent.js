"use strict";
var __decorate = this && this.__decorate || function (t, i, o, e) {
    var a, s = arguments.length,
        n = s < 3 ? i : null === e ? e = Object.getOwnPropertyDescriptor(i, o) : e;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) n = Reflect.decorate(t, i, o, e);
    else
        for (var h = t.length - 1; 0 <= h; h--)(a = t[h]) && (n = (s < 3 ? a(n) : 3 < s ? a(i, o, n) : a(i, o)) ||
            n);
    return 3 < s && n && Object.defineProperty(i, o, n), n
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FloroRanchEntityDataComponent = void 0;
const Log_1 = require("../../../../../Core/Common/Log"),
    Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    MathUtils_1 = require("../../../../../Core/Utils/MathUtils"),
    FloroRanchBuffData_1 = require("../../Data/FloroRanchBuffData"),
    FloroRanchCurrencyData_1 = require("../../Data/FloroRanchCurrencyData"),
    FloroRanchTagData_1 = require("../../Data/FloroRanchTagData"),
    FloroRanchComponentDefine_1 = require("../FloroRanchComponentDefine"),
    FloroRanchEntityDataBaseComponent_1 = require("./FloroRanchEntityDataBaseComponent");
let FloroRanchEntityDataComponent = class FloroRanchEntityDataComponent extends FloroRanchEntityDataBaseComponent_1
    .FloroRanchEntityDataBaseComponent {
        constructor() {
            super(...arguments), this.EntityId = 0, this.EntityType = 1, this.ConfigId = 0, this.Point = 0, this
                .LastPoint = 0, this.StartStage = 0, this.StartDay = 0, this.TagId = 0, this.Count = 1, this
                .Income = 0, this.DailySaleData = new FloroRanchCurrencyData_1.FloroRanchCurrencyData(3), this
                .TipShowBuffList = [], this.$Hu = [], this.BuffMap = new Map, this.TagData = new FloroRanchTagData_1
                .FloroRanchTagData, this.Tld = !1
        }
        RefreshEntityData(t) {
            this.EntityId = t.Tru, this.EntityType = t.h5n, this.LastPoint = this.Point, this.Point = t.Eps, this
                .ConfigId = t.s5n, this.StartStage = t.bru, this.StartDay = t.Rru, this.TagId = t.m5n, this.TagData
                .SetTagId(this.TagId);
            var i = t.bc0;
            i && this.TagData.SetDynamicParams(Number(MathUtils_1.MathUtils.LongToBigInt(i.Pc0)), Number(MathUtils_1
                .MathUtils.LongToBigInt(i.Ac0)), Number(MathUtils_1.MathUtils.LongToBigInt(i.Uc0))), this.BJ1(t
                .Uru), this.Count = t.D8n, this.DailySaleData.SetAmount(Number(MathUtils_1.MathUtils
                .LongToBigInt(t.a7u)))
        }
        BJ1(t) {
            this.BuffMap.clear(), this.TipShowBuffList.length = 0, this.$Hu.length = 0;
            for (const o of t) {
                var i = new FloroRanchBuffData_1.FloroRanchBuffData;
                i.RefreshBuffData(o), this.BuffMap.set(i.GetInstanceId(), i), this.AddBuffDataToShowList(i)
            }
        }
        UpdateBuff(t) {
            t.h5n === Protocol_1.Aki.Protocol.GSu.Proto_BuffOpAdd ? this.AddBuff(t.C7c) : t.h5n === Protocol_1.Aki
                .Protocol.GSu.Proto_BuffOpRemove ? this.RemoveBuff(t.C7c) : this.RefreshBuff(t.C7c)
        }
        AddBuff(t) {
            var i = this.BuffMap.get(t.Tru);
            i ? Log_1.Log.CheckError() && Log_1.Log.Error("FloroRanchGamePlay", 58, "Buff is already exist!", [
                "Entity", this.Info()
            ], ["BuffId", i.GetConfigId()], ["BuffInstanceId", i.GetInstanceId()], ["AddBuffInstanceId", t
                .Tru
            ]) : ((i = new FloroRanchBuffData_1.FloroRanchBuffData)
                .RefreshBuffData(t), this.BuffMap.set(i.GetInstanceId(), i), this.AddBuffDataToShowList(i))
        }
        RemoveBuff(t) {
            var i = this.BuffMap.get(t.Tru);
            i ? (this.BuffMap.delete(i.GetInstanceId()), i.IsShowOnTip && this.TipShowBuffList.splice(this
                    .TipShowBuffList.indexOf(i), 1), i.IsShowEffect && this.$Hu.splice(this.$Hu.indexOf(i), 1)) :
                Log_1.Log.CheckError() && Log_1.Log.Error("FloroRanchGamePlay", 58, "Buff is not exist!", ["Entity",
                    this.Info()
                ], ["BuffId", t.s5n], ["BuffInstanceId", t.Tru])
        }
        RefreshBuff(t) {
            var i = this.BuffMap.get(t.Tru);
            i ? i.RefreshBuffData(t) : Log_1.Log.CheckError() && Log_1.Log.Error("FloroRanchGamePlay", 58,
                "Buff is not exist!", ["Entity", this.Info()], ["BuffId", t.s5n], ["BuffInstanceId", t.Tru])
        }
        AddBuffDataToShowList(t) {
            t.IsShowOnTip && this.TipShowBuffList.push(t), t.IsShowEffect && this.$Hu.push(t)
        }
        GetMinRemindDayBuff() {
            if (0 !== this.$Hu.length) return this.$Hu.reduce((t, i) => i.RemindDay < t.RemindDay ? i : t, this.$Hu[
                0])
        }
        Info() {
            return `EntityId: ${this.EntityId}, EntityType: ${this.EntityType}, Point: ${this.Point}, TagId: ` +
                this.TagId
        }
        DebugInfo() {
            return "EntityId: " + this.EntityId
        }
        Remove() {
            this.Tld = !0
        }
        get IsValid() {
            return !this.Tld
        }
    };
FloroRanchEntityDataComponent = __decorate([(0, FloroRanchComponentDefine_1.RegisterFloroRanchEntityComponent)(0)],
    FloroRanchEntityDataComponent), exports.FloroRanchEntityDataComponent = FloroRanchEntityDataComponent;
//# sourceMappingURL=FloroRanchEntityDataComponent.js.map
