"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.CustomConditionListener = void 0;
class CustomConditionListener
{

    constructor(t)
    {

        this.OnConditionChange = void 0;
        this.OnConditionChange = t
    }
    Clear()
    {

        this.SetListenerEnable(!1);
        this.OnConditionChange = void 0
    }
}
exports.CustomConditionListener = CustomConditionListener;
//# sourceMappingURL=CustomConditionListener.js.map
