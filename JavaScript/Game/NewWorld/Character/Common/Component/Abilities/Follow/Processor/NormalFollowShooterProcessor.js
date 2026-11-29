"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.NormalFollowShooterProcessor = void 0;
const InputEnums_1 = require("../../../../../../../Input/InputEnums");
FollowShooterProcessorBase_1 = require("./FollowShooterProcessorBase");
class NormalFollowShooterProcessor extends FollowShooterProcessorBase_1.FollowShooterProcessorBase
{
    HandlePress(s, e)
    {
        let t = void 0;
        switch (s)
        {
            case InputEnums_1.EInputAction.攻击:
                t = this.BpInputComp.攻击按下(e);
                break;
            case InputEnums_1.EInputAction.技能1:
                t = this.BpInputComp.技能1按下(e);
                break;
            case InputEnums_1.EInputAction.幻象1:
                t = this.BpInputComp.幻象1按下(e);
                break;
            case InputEnums_1.EInputAction.幻象2:
                t = this.BpInputComp.幻象2按下(e);
                break;
            case InputEnums_1.EInputAction.大招:
                t = this.BpInputComp.大招按下(e)
        }
        return t
    }
    HandleHold(s, e)
    {
        let t = void 0;
        switch (s)
        {
            case InputEnums_1.EInputAction.攻击:
                t = this.BpInputComp.攻击长按(e);
                break;
            case InputEnums_1.EInputAction.技能1:
                t = this.BpInputComp.技能1长按(e);
                break;
            case InputEnums_1.EInputAction.幻象1:
                t = this.BpInputComp.幻象1长按(e);
                break;
            case InputEnums_1.EInputAction.幻象2:
                t = this.BpInputComp.幻象2长按(e);
                break;
            case InputEnums_1.EInputAction.大招:
                t = this.BpInputComp.大招长按(e)
        }
        return t
    }
    HandleRelease(s, e)
    {
        let t = void 0;
        switch (s)
        {
            case InputEnums_1.EInputAction.攻击:
                t = this.BpInputComp.攻击抬起(e);
                break;
            case InputEnums_1.EInputAction.技能1:
                t = this.BpInputComp.技能1抬起(e);
                break;
            case InputEnums_1.EInputAction.幻象1:
                t = this.BpInputComp.幻象1抬起(e);
                break;
            case InputEnums_1.EInputAction.幻象2:
                t = this.BpInputComp.幻象2抬起(e);
                break;
            case InputEnums_1.EInputAction.大招:
                t = this.BpInputComp.大招抬起(e)
        }
        return t
    }
}
exports.NormalFollowShooterProcessor = NormalFollowShooterProcessor;
//# sourceMappingURL=NormalFollowShooterProcessor.js.map
