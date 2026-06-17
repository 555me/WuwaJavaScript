"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.SettingSliderReduceReverseComponent = exports.SettingSliderIncreaseReverseComponent = exports.SettingSliderReduceComponent = exports.SettingSliderIncreaseComponent = exports.SliderReduceReverseComponent = exports.SliderIncreaseReverseComponent = exports.SliderReduceComponent = exports.SliderIncreaseComponent = exports.SliderComponent = void 0;
const UiNavigationNewController_1 = require("../New/UiNavigationNewController");
HotKeyComponent_1 = require("./HotKeyComponent");
INTERVAL = .05;
DEAD_AREA = .4;
class SliderComponent extends HotKeyComponent_1.HotKeyComponent
{

    SetValue(e)
    {

        UiNavigationNewController_1.UiNavigationNewController.SliderComponentSetValue(this.GetBindButtonTag(), e)
    }
}
class SliderIncreaseComponent extends(exports.SliderComponent = SliderComponent)
{

    OnRelease(e)
    {

        this.SetValue(INTERVAL)
    }
    OnInputAxis(e, n)
    {

        n <= DEAD_AREA || this.SetValue(n * INTERVAL)
    }
}
exports.SliderIncreaseComponent = SliderIncreaseComponent;
class SliderReduceComponent extends SliderComponent
{

    OnRelease(e)
    {

        this.SetValue(-INTERVAL)
    }
    OnInputAxis(e, n)
    {

        n >= -DEAD_AREA || this.SetValue(n * INTERVAL)
    }
}
exports.SliderReduceComponent = SliderReduceComponent;
class SliderIncreaseReverseComponent extends SliderComponent
{

    OnRelease(e)
    {

        this.SetValue(INTERVAL)
    }
    OnInputAxis(e, n)
    {

        n >= -DEAD_AREA || this.SetValue(-n * INTERVAL)
    }
}
exports.SliderIncreaseReverseComponent = SliderIncreaseReverseComponent;
class SliderReduceReverseComponent extends SliderComponent
{

    OnRelease(e)
    {

        this.SetValue(-INTERVAL)
    }
    OnInputAxis(e, n)
    {

        n <= DEAD_AREA || this.SetValue(-n * INTERVAL)
    }
}
exports.SliderReduceReverseComponent = SliderReduceReverseComponent;
const SETTING_DEAD_AREA = .073;
SETTING_INTERVAL = .01;
class SettingSliderIncreaseComponent extends SliderIncreaseComponent
{

    OnInputAxis(e, n)
    {

        n <= SETTING_DEAD_AREA || this.SetValue(n * SETTING_INTERVAL)
    }
}
exports.SettingSliderIncreaseComponent = SettingSliderIncreaseComponent;
class SettingSliderReduceComponent extends SliderReduceComponent
{

    OnInputAxis(e, n)
    {

        n >= -SETTING_DEAD_AREA || this.SetValue(n * SETTING_INTERVAL)
    }
}
exports.SettingSliderReduceComponent = SettingSliderReduceComponent;
class SettingSliderIncreaseReverseComponent extends SliderIncreaseComponent
{

    OnInputAxis(e, n)
    {

        n >= -SETTING_DEAD_AREA || this.SetValue(-n * SETTING_INTERVAL)
    }
}
exports.SettingSliderIncreaseReverseComponent = SettingSliderIncreaseReverseComponent;
class SettingSliderReduceReverseComponent extends SliderReduceComponent
{

    OnInputAxis(e, n)
    {

        n <= SETTING_DEAD_AREA || this.SetValue(-n * SETTING_INTERVAL)
    }
}
exports.SettingSliderReduceReverseComponent = SettingSliderReduceReverseComponent;
//# sourceMappingURL=SliderComponent.js.map
