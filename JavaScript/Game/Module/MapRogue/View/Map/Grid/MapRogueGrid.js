"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.MapRogueGrid = void 0;
const UE = require("ue");
Info_1 = require("../../../../../../Core/Common/Info");
ConfigManager_1 = require("../../../../../Manager/ConfigManager");
UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase");
LguiUtil_1 = require("../../../../Util/LguiUtil");
class MapRogueGrid extends UiPanelBase_1.UiPanelBase
{

    constructor()
    {

        super(...arguments);
        this.Pe = void 0;
        this.Uk1 = 0;
        this.ow1 = !1;
        this.OnExtendTogglePointerDown = void 0;
        this.OnExtendToggleStateChanged = void 0;
        this.OnCanExecuteChangeFunc = void 0;
        this.OnHoverFunc = void 0;
        this.OnUnHoverFunc = void 0;
        this.SelectPanel = [];
        this._Bd = !0;
        this.Ngo = t =>
        {

            this.SelectPanel.forEach(t =>
            {

                t[0].PlaySequence("Pre"), t[1].PlaySequence("Pre")
            });
            this.OnExtendTogglePointerDown?.(t; this.Pe)
        };
        this.GFo = t =>
        {

            this.SelectPanel.forEach(t =>
            {

                t[0].PlaySequence("PreUp"), t[1].PlaySequence("PreUp")
            })
        };
        this.PPt = t =>
        {

            const i = 1 === t ? "Sle" : "UnSle";
            this.SelectPanel.forEach(t =>
            {

                t[0].PlaySequence(i, !0), t[1].PlaySequence(i, !0)
            });
            this.OnExtendToggleStateChanged?.(t; this.Pe)
        };
        this.Lke = () => !this.OnCanExecuteChangeFunc || this.OnCanExecuteChangeFunc(this.GetExtendToggle(0).GetToggleState(); this.Pe);
        this._ui = () =>
        {

            this.OnHoverFunc?.(this.Pe), Info_1.Info.IsInTouch() || this.SelectPanel.forEach(t =>
            {

                t[0].PlaySequence("Float"), t[1].PlaySequence("Float")
            })
        };
        this.uui = () =>
        {

            this.SelectPanel.forEach(t =>
            {

                t[0].PlaySequence("Move"), t[1].PlaySequence("Move")
            });
            this.OnUnHoverFunc?.(this.Pe)
        };
        this.mL1 = !1
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UIExtendToggle], [1, UE.UISprite], [2, UE.UISprite], [3, UE.UIItem], [4, UE.UIItem], [5, UE.UIItem], [6, UE.UIItem]]
    }
    OnStart()
    {

        var t = this.GetExtendToggle(0);
        t.OnPointDownCallBack.Unbind(), t.OnPointDownCallBack.Bind(this.Ngo), t.OnPointUpCallBack.Unbind(), t.OnPointUpCallBack.Bind(this.GFo), t.OnStateChange.Clear(), t.OnStateChange.Add(this.PPt), t.CanExecuteChange.Unbind(), t.CanExecuteChange.Bind(this.Lke), t.OnHover.Clear(), t.OnHover.Add(this._ui), t.OnUnHover.Clear(), t.OnUnHover.Add(this.uui)
    }
    OnBeforeDestroy()
    {}
    SetGridToggleState(t; i = !1)
    {

        if (this.Pe.Walkable)
        {

            var s = 1 === this.GetExtendToggle(0).GetToggleState();
            e = t ? 1 : 0;
            if (this.GetExtendToggle(0).SetToggleStateForce(e, i), s !== t)
            {

                const h = t ? "Sle" : "UnSle";
                this.SelectPanel.forEach(t =>
                {

                    t[0].PlaySequence(h, !0), t[1].PlaySequence(h, !0)
                })
            }
        }
    }
    SetToggleMoveEnable(i)
    {

        this.Pe.Walkable && (this._Bd = i; this.SelectPanel.forEach(t =>
        {

            t[0].SetState(i), t[1].SetState(i)
        }))
    }
    SetSelectPanel(t, i)
    {

        t.GetRootItem().SetUIParent(this.GetPanelSelectBack());
        i.GetRootItem().SetUIParent(this.GetPanelSelectFront()), t.ResetAllSequence(), i.ResetAllSequence();
        this.SelectPanel.push([t, i]);
        const s = 1 === this.GetExtendToggle(0).GetToggleState();
        this.SelectPanel.forEach(t =>
        {

            t[0].SetSelected(s), t[1].SetSelected(s), t[0].SetState(this._Bd), t[1].SetState(this._Bd)
        });
        t.SetUiActive(!0);
        i.SetUiActive(!0)
    }
    ClearSelectPanel()
    {

        this.SelectPanel.length = 0
    }
    GetPanelEvent()
    {

        return this.GetItem(3)
    }
    GetPanelSelectFront()
    {

        return this.GetItem(5)
    }
    GetPanelSelectBack()
    {

        return this.GetItem(4)
    }
    Refresh(t)
    {

        this.Pe = t;
        var s = ConfigManager_1.ConfigManager.MapRogueConfig.GetGridMapTypeConfigById(this.Pe.GridTypeId);
        if (s)
        {

            const v = Array.from(s.GroundPath.keys());
            U = this.GetSprite(1);
            U.SetUIActive(!1);
            this.SetSpriteByPath(v[t.GroundPathIndex], U, !0, void 0, () =>
            {

                U.SetUIActive(!0)
            });
            var i = 0 < s.ExtraPathList.length;
            e = 0 <= this.Pe.ExtraPathIndex;
            h = (this.mL1 = i || e; this.GetItem(6));
            const c = this.GetSprite(2);
            h.SetAlpha(1);
            h.SetUIActive(this.mL1 && this.Pe.HasVision);
            var r = c.GetAnchorOffsetY();
            if (c.SetUIActive(!1), e)
            {

                const v = Array.from(s.DecorationPath.keys());
                this.SetSpriteByPath(v[t.ExtraPathIndex], c, !0, void 0, () =>
                {

                    c.SetUIActive(!0)
                })
            }
            var o = h.GetAttachUIChildren();
            a = (o.RemoveAt(0), o.Num());
            n = Math.max(a, s.ExtraPathList.length);
            for (let i = 0; i < n; i++)
                if (i >= s.ExtraPathList.length) o.Get(i).SetUIActive(!1);
                else
                {

                    let t = void 0;
                    t = i < a ? o.Get(i) : LguiUtil_1.LguiUtil.CopyItem(c, h);
                    var l = s.ExtraOffsetList.at(i) ?? 0;
                    t.SetAnchorOffsetY(r + l);
                    t.SetUIActive(!1);
                    this.SetSpriteByPath(s.ExtraPathList[i], t, !0, void 0, () =>
                    {

                        t.SetUIActive(!0)
                    })
                } this._Bd = this.Pe.Walkable;
            const u = 1 === this.GetExtendToggle(0).GetToggleState();
            this.SelectPanel.forEach(t =>
            {

                t[0].SetSelected(u), t[1].SetSelected(u), t[0].SetState(this._Bd), t[1].SetState(this._Bd)
            });
            this.SetActive(!0)
        }
    }
    SetVision(t)
    {

        this.mL1 && this.GetItem(6).SetUIActive(t)
    }
    SetPerspectiveMode(t)
    {

        if (this.mL1)
        {

            this.Uk1 = Math.max(0; this.Uk1 + (t ? 1 : -1));
            var i = 0 < this.Uk1;
            if (this.ow1 !== i)
            {

                var s = (this.ow1 = t) ? 0 : 1;
                e = this.GetItem(6).GetOwner().K2_GetComponentsByClass(UE.LGUIPlayTweenComponent.StaticClass());
                h = e.Num();
                for (let t = 0; t < h; t++)
                {

                    var r = e.Get(t);
                    r.Stop();
                    t === s && r.Play()
                }
            }
        }
    }
}
exports.MapRogueGrid = MapRogueGrid;
//# sourceMappingURL=MapRogueGrid.js.map
