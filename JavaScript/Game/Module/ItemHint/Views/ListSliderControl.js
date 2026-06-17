"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.ListSliderControl = exports.LIST_SLIDER_ITEM_SHOW_TIME = exports.LIST_SLIDER_ITEM_SLIDER_TIME = exports.LIST_SLIDER_ITEM_ADD_TIME = exports.LIST_SLIDER_MAX_SHOW_COUNT = exports.SliderItem = void 0;
const UE = require("ue");
Log_1 = require("../../../../Core/Common/Log");
TimerSystem_1 = require("../../../../Core/Timer/TimerSystem");
ConfigManager_1 = require("../../../Manager/ConfigManager");
UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
UiActorPool_1 = require("../../../Ui/UiActorPool");
LguiUtil_1 = require("../../Util/LguiUtil");
LOAD_LIMIT_TIME = 2e3;
class SliderItem extends UiPanelBase_1.UiPanelBase
{

    constructor()
    {

        super(...arguments);
        this.AddShowTimeInternal = 0;
        this.h0i = 0;
        this.FinishPlayStart = () =>
        {

            this.h0i = 2;
            this.PlayHalfway()
        };
        this.FinishPlayHalfway = () =>
        {};
        this.FinishPlayEnd = () =>
        {

            this.h0i = 4
        }
    }
    get AddShowTime()
    {

        return this.AddShowTimeInternal
    }
    set AddShowTime(t)
    {

        this.AddShowTimeInternal = t
    }
    get Status()
    {

        return this.h0i
    }
    set Status(t)
    {

        this.h0i = t
    }
    async AsyncLoadUiResource()
    {}
    InitData()
    {}
    Play()
    {

        this.h0i = 1;
        this.AddShowTime = 0;
        this.PlayStart()
    }
    PlayStart()
    {}
    PlayHalfway()
    {}
    PlayEnd()
    {}
    Tick(t)
    {

        this.OnTick(t)
    }
    ActiveStatusChange(t)
    {

        this.OnActiveStatusChange(t)
    }
    OnActiveStatusChange(t)
    {}
    OnTick(t)
    {}
    ShowTimeIsEnough(t)
    {

        return this.AddShowTime >= t
    }
}
exports.SliderItem = SliderItem;
exports.LIST_SLIDER_MAX_SHOW_COUNT = 8;
exports.LIST_SLIDER_ITEM_ADD_TIME = 100;
exports.LIST_SLIDER_ITEM_SLIDER_TIME = 100;
exports.LIST_SLIDER_ITEM_SHOW_TIME = 2e3;
class ListSliderControl
{

    constructor(t)
    {

        this.Pe = void 0;
        this._0i = void 0;
        this.eGe = void 0;
        this.u0i = void 0;
        this.c0i = 0;
        this.M0i = 0;
        this.p0i = 0;
        this.E0i = !1;
        this.IsFinish = !1;
        this.hn = 0;
        this.S0i = 0;
        this.y0i = 0;
        this.v0i = 0;
        this.f0i = void 0;
        this.zi_ = void 0;
        this.T0i = void 0;
        this.NPt = void 0;
        this.m0i = new Array;
        this.d0i = new Array;
        this.HG1 = [], (this.Pe = t) && (this._0i = t.ParentUi, t.ChildResourceId ? this.NPt = t.ChildResourceId : t.ChildTemplate ? this.u0i = t.ChildTemplate : this.u0i = t.ParentUi.GetAttachUIChild(0); this.u0i && (this.u0i?.SetUIActive(!1); this.c0i = this.u0i.GetHeight()); this.E0i = t.ParentUi.IsUIActiveInHierarchy(); this.eGe = t.ParentUi.GetOwner().GetComponentByClass(UE.UIVerticalLayout.StaticClass()); this.f0i = t.SliderMode ?? 1; this.zi_ = t.TickMode ?? 0; this.y0i = t.MaxShowCount ?? exports.LIST_SLIDER_MAX_SHOW_COUNT; this.p0i = 0)
    }
    SetDynamicLoadResourceId(t)
    {

        this.NPt = t
    }
    DisEnableParentLayout()
    {

        this._0i ? this.eGe ? this.eGe.SetEnable(!1) : Log_1.Log.CheckError() && Log_1.Log.Error("ItemHint", 8, "ListSliderControl错误, 父节点不包含UIVerticalLayout组件") : Log_1.Log.CheckError() && Log_1.Log.Error("ItemHint", 8, "ListSliderControl错误, ParentUiItem为undefined")
    }
    Tick(t)
    {

        if (this.L0i(); this.D0i(); this.E0i)
        {

            if (this.m0i.length <= 0 && !this.r0i()) return this.IsFinish ? void 0 : (this.IsFinish = !0, void this.Pe?.FinishCallback?.());
            this.IsFinish && (this.IsFinish = !1);
            let s = t;
            h = (s > TimerSystem_1.MIN_TIME && (s = TimerSystem_1.MIN_TIME), 0);
            if (this.m0i.forEach((t, i) =>
                {

                    this.R0i(t, i);
                    this.SliderItemTick(t, s, i), (0 !== this.f0i || t.Status < 3) && h++
                }); this.U0i(s); this.A0i(), !(h > this.y0i))
            {

                if (this.S0i !== h && (this.S0i = h; this.P0i()); 1 === this.hn && this.v0i > LOAD_LIMIT_TIME && (this.T0i.Status = 5; this.T0i = void 0; this.hn = 0; this.v0i = 0), !this.r0i()) return 1 === this.hn ? void(this.v0i += s) : void(2 === this.hn && (Log_1.Log.CheckInfo() && Log_1.Log.Info("ItemHint", 10, "[ListSliderControl::Tick]检查不到下个对象,执行缓存对象逻辑,到None"); this.T0i.SetActive(!0); this.T0i.Play(); this.T0i = void 0; this.hn = 0; this.v0i = 0));
                t = this.CId();
                this.v0i >= t && 2 === this.hn && (this.T0i && (this.T0i.SetActive(!0); this.T0i.Play(); this.T0i = void 0); this.v0i = 0; this.hn = 0);
                0 === this.hn && (this.hn = 1; this.x0i().then(t =>
                {

                    this.T0i = t;
                    this.T0i.AsyncLoadUiResource().then(() =>
                    {

                        this.T0i && (this.T0i.InitData(); this.T0i.SetActive(!1); this.hn = 2)
                    }, () =>
                    {

                        this.T0i.Status = 5;
                        this.T0i = void 0;
                        this.hn = 0;
                        this.v0i = 0, Log_1.Log.CheckInfo() && Log_1.Log.Info("ItemHint", 10, "[ListSliderControl::Tick]异步加载格子失败,到None")
                    })
                }));
                this.v0i += s
            }
        }
    }
    L0i()
    {

        var t = this._0i.IsUIActiveInHierarchy();
        if (t !== this.E0i)
        {

            Log_1.Log.CheckDebug() && Log_1.Log.Debug("ItemHint", 8, "滑动状态变化", ["activeStatus", t]);
            this.E0i = t;
            for (const i of this.m0i) i.ActiveStatusChange(t)
        }
    }
    D0i()
    {

        var t = this.pId();
        if (t !== this.y0i && (Log_1.Log.CheckInfo() && Log_1.Log.Info("ItemHint", 10, "[ListSliderControl::Tick]最大数量发生变化"); this.y0i = t; 0 === this.CId()))
            for (const i of this.m0i) i.AddShowTime = 0
    }
    R0i(t, i)
    {

        t = t.GetRootItem();
        i = -this.M0i - this.eGe.Padding.Top - .5 * this.c0i - (i + this.p0i) * (this.c0i + this.eGe.Spacing);
        t.SetAnchorOffsetY(i)
    }
    SliderItemTick(t, i, s)
    {

        t.Tick(i);
        1 === this.zi_ && 0 !== s || (2 === t.Status && (t.AddShowTime += i), 0 !== this.f0i && 0 !== s) || (4 === t.Status ? t.Status = 5 : 2 === t.Status && t.AddShowTime >= this.Wld() && (t.Status = 3, t.PlayEnd(); 0 === this.f0i) && (this.p0i--; this.w0i()))
    }
    async x0i()
    {

        let i = void 0;
        if (0 < this.d0i.length) i = this.d0i.shift();
        else
        {

            let t = void 0;
            var s;
            void 0 === this.NPt ? (t = LguiUtil_1.LguiUtil.CopyItem(this.u0i; this._0i), Log_1.Log.CheckDebug() && Log_1.Log.Debug("ItemHint", 10, "测试代码,拷贝Item", ["length";
this.m0i.length + 1])) : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("ItemHint", 10, "测试代码,池子拿Item", ["length";
this.m0i.length + 1], ["ResourceId";
this.NPt]); s = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(this.NPt), (s = await UiActorPool_1.UiActorPool.GetAsync(s; this._0i)).UiItem.SetAnchorHAlign(1), s.UiItem.SetAnchorVAlign(1), s.UiItem.SetUIActive(!1); this.HG1.push(s); t = s.UiItem; 0 === this.c0i && (this.c0i = t.GetHeight())), await (i = this.Vld()).CreateByActorAsync(t.GetOwner())
        }
        return this.m0i.push(i), i
    }
    U0i(t)
    {

        this.M0i <= 0 || (this.M0i -= this.c0i / this.$ld() * t, 0 < this.M0i) || (this.M0i = 0)
    }
    A0i()
    {

        for (var t = this.m0i; !(t.length <= 0);)
        {

            var i = t[0];
            if (5 !== i.Status) return;
            i.Status = 0, t.shift();
            i.SetActive(!1);
            this.d0i.push(i);
            1 === this.f0i ? this.w0i() : 0 === this.f0i && this.p0i++
        }
    }
    w0i()
    {

        this.M0i += this.c0i + this.eGe.Spacing
    }
    DestroyMe()
    {

        this.eGe && this.eGe.SetEnable(!0);
        for (const t of this.HG1) UiActorPool_1.UiActorPool.RecycleAsync(t, t.Path);
        this.d0i = void 0
    }
    P0i()
    {

        this._0i.SetHeight(this.S0i * this.c0i)
    }
    Vld()
    {

        return this.Pe.CreateProxyFunction()
    }
    r0i()
    {

        return this.Pe.CheckNext()
    }
    pId()
    {

        return this.Pe?.MaxShowCount ?? exports.LIST_SLIDER_MAX_SHOW_COUNT
    }
    CId()
    {

        return this.Pe?.AddItemTime ?? exports.LIST_SLIDER_ITEM_ADD_TIME
    }
    $ld()
    {

        return this.Pe?.ItemSliderTime ?? exports.LIST_SLIDER_ITEM_SLIDER_TIME
    }
    Wld()
    {

        return this.Pe?.ItemShowTime ?? exports.LIST_SLIDER_ITEM_SHOW_TIME
    }
}
exports.ListSliderControl = ListSliderControl;
//# sourceMappingURL=ListSliderControl.js.map
