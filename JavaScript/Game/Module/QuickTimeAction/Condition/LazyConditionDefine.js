"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.CfgLazyConditionForEntityEvent = exports.CfgLazyConditionForInput = exports.CfgLazyConditionForTag = exports.CfgLazyConditionForAttribute = exports.CfgLazyConditionBase = exports.CfgLazyConditionGroup = void 0;
const GameplayTagUtils_1 = require("../../../../Core/Utils/GameplayTagUtils");
class CfgLazyConditionGroup
{

    constructor()
    {

        this.ConditionGroup = [];
        this.ConditionFormula = "";
        this.PayloadId = 0
    }
}
exports.CfgLazyConditionGroup = CfgLazyConditionGroup;
class CfgLazyConditionBase
{

    constructor()
    {

        this.ConditionType = void 0
    }
}
class CfgLazyConditionForAttribute extends(exports.CfgLazyConditionBase = CfgLazyConditionBase)
{

    constructor()
    {

        super();
        this.ComparisonLogic = void 0;
        this.Value = 0;
        this.RangeL = 0;
        this.RangeR = 0;
        this.AttributeId1 = 0;
        this.AttributeId2 = 0;
        this.AttributeRate = 0;
        this.Reverse = !1;
        this.ConditionType = 2
    }
}
exports.CfgLazyConditionForAttribute = CfgLazyConditionForAttribute;
class CfgLazyConditionForTag extends CfgLazyConditionBase
{

    constructor()
    {

        super();
        this.TagToCheck = void 0;
        this.AnyTag = !1;
        this.Reverse = !1;
        this.ConditionType = 1
    }
    InitForQta(t)
    {

        this.TagToCheck = GameplayTagUtils_1.GameplayTagUtils.ConvertFromUeContainer(t.Tags);
        this.AnyTag = t.AnyTag;
        this.Reverse = t.Reverse
    }
}
exports.CfgLazyConditionForTag = CfgLazyConditionForTag;
class CfgLazyConditionForInput extends CfgLazyConditionBase
{

    constructor()
    {

        super();
        this.ActionName = "";
        this.KeyMatchType = 3;
        this.Reverse = !1;
        this.ConditionType = 3
    }
    InitForQta(t, s)
    {

        this.ActionName = t;
        this.KeyMatchType = s.InputMatchType;
        this.Reverse = s.Reverse
    }
}
exports.CfgLazyConditionForInput = CfgLazyConditionForInput;
class CfgLazyConditionForEntityEvent extends CfgLazyConditionBase
{

    constructor()
    {

        super();
        this.EventName = 1;
        this.ConditionType = 4
    }
    InitForQta(t)
    {

        this.EventName = t.EventName
    }
}
exports.CfgLazyConditionForEntityEvent = CfgLazyConditionForEntityEvent;
//# sourceMappingURL=LazyConditionDefine.js.map
