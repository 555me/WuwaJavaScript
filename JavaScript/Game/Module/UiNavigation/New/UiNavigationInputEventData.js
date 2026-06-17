"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.UiNavigationInputEventData = void 0;
const UiNavigationDefine_1 = require("./UiNavigationDefine");
class UiNavigationInputEventData {
    static ActivateInputEventDataOnce() {
        return this.CurrentMaxEventId
    }
    static CreateInputEventData(t, i) {
        let a = this.InUseInputEventDataMap.get(t),
            e = (a || (a = new Map, this.InUseInputEventDataMap.set(t, a)), a.get(i));
        return void 0 === e && (e = 0 < this.EmptyEventIdList.length ? this.EmptyEventIdList.shift() : this
            .CurrentMaxEventId++, a.set(i, e)), e
    }
    static RecycleInputEventData(t, i) {
        var a, t = this.InUseInputEventDataMap.get(t);
        return t && t.has(i) && void 0 !== (a = t.get(i)) ? (t.delete(i), this.EmptyEventIdList.push(a), a) :
            UiNavigationDefine_1.GAMEPAD_POINT_ID
    }
    static TryClearUnValidData() {
        var t = [];
        for (const e of this.InUseInputEventDataMap.values())
            for (var [i, a] of e) i.IsValid() && i.GetNavigationComponent()
                .IsActive() || (e.delete(i), this.EmptyEventIdList.push(a), t.push(a));
        return t
    }
}(exports.UiNavigationInputEventData = UiNavigationInputEventData)
.CurrentMaxEventId = UiNavigationDefine_1.GAMEPAD_POINT_ID, UiNavigationInputEventData.EmptyEventIdList = [],
    UiNavigationInputEventData.InUseInputEventDataMap = new Map;
//# sourceMappingURL=UiNavigationInputEventData.js.map
