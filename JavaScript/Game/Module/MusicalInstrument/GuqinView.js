"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.GuqinView = void 0;
const UE = require("ue");
AudioSystem_1 = require("../../../Core/Audio/AudioSystem");
CustomPromise_1 = require("../../../Core/Common/CustomPromise");
Info_1 = require("../../../Core/Common/Info");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
Global_1 = require("../../Global");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
ModelManager_1 = require("../../Manager/ModelManager");
UiPanelBase_1 = require("../../Ui/Base/UiPanelBase");
UiSequencePlayer_1 = require("../../Ui/Base/UiSequencePlayer");
PopupCaptionItem_1 = require("../../Ui/Common/PopupCaptionItem");
GridProxyAbstract_1 = require("../Util/Grid/GridProxyAbstract");
GenericLayout_1 = require("../Util/Layout/GenericLayout");
MusicalInstrumentBaseView_1 = require("./MusicalInstrumentBaseView");
class GuqinView extends MusicalInstrumentBaseView_1.MusicalInstrumentBaseView
{
    constructor()
    {
        super(...arguments);
        this.lqe = void 0;
        this.KHv = void 0;
        this.QHv = void 0;
        this.YHv = void 0;
        this.zHv = 1;
        this.SPe = void 0;
        this.qty = [];
        this.Oty = [];
        this.Etl = (t, e) =>
        {
            if (2 === e) this.OnGamepadChangePitch(1);
            else
                for (const i of this.qty) i.Refresh(!0)
        };
        this.JHv = () =>
        {
            var t = new GuqinQteItem;
            return t.GetKeyConfigCallback = this.ZHv, t
        };
        this.ZHv = (t, e) => this.GetSubModel().GetKeyConfig(t, e);
        this.ejv = t =>
        {
            this.zHv = t, (1 === this.zHv ? this.QHv : this.KHv)?.SetToggleState(0, !0);
            for (const e of this.KeyItems)
                for (const i of e) i.RefreshMode(t);
            this.SPe?.PlayOrReplaySequenceByName("Switch")
        };
        this.AMo = () =>
        {
            this.Exit()
        };
        this.dpt = () =>
        {
            ControllerHolder_1.ControllerHolder.HelpController.OpenHelpById(662)
        }
    }
    GetMusicalInstrumentType()
    {
        return 0
    }
    GetSubModel()
    {
        return ModelManager_1.ModelManager.MusicalInstrumentModel.GetSubModel(0)
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [2, UE.UIItem], [3, UE.UIItem], [4, UE.UIItem], [5, UE.UIItem], [6, UE.UIItem], [7, UE.UILayoutBase], [8, UE.UIItem], [9, UE.UIItem]]
    }
    async OnBeforeStartAsync()
    {
        this.KHv = new GuqinModeToggleItem;
        this.KHv.AudioType = 1;
        this.KHv.SelectCallback = this.ejv;
        this.QHv = new GuqinModeToggleItem;
        this.QHv.AudioType = 2;
        this.QHv.SelectCallback = this.ejv, await Promise.all([this.KHv.CreateThenShowByActorAsync(this.GetItem(1).GetOwner());
this.QHv.CreateThenShowByActorAsync(this.GetItem(2).GetOwner());
this.lKv()])
    }
    async lKv()
    {
        var t = [3, 4, 5];
        s = [];
        for (let i = 0; i < t.length; i++)
        {
            var r = this.GetItem(t[i]).GetAttachUIChildren();
            h = [];
            this.KeyItems[i] = h;
            for (let t = 0; e = r.Num(); t < e; t++)
            {
                var o = new GuqinKeyItem;
                o.RowIndex = i;
                o.ColumnIndex = t;
                o.OnPointerDownCallback = this.OnKeyItemPointerDown, h.push(o), s.push(o.CreateThenShowByActorAsync(r.Get(t).GetOwner()))
            }
            var e = new ZitherKeyGroupView;
            e.KeyItems = h;
            this.qty.push(e), s.push(e.CreateThenShowByActorAsync(this.GetItem(t[i]).GetParentAsUIItem().GetOwner()))
        }
        await Promise.all(s)
    }
    OnStart()
    {
        this.Ore();
        this.GetItem(9)?.SetUIActive(!1);
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0));
        this.lqe.SetCloseCallBack(this.AMo);
        this.lqe.SetHelpCallBack(this.dpt);
        this.KHv?.SetToggleState(1, !0);
        this.SPe = new UiSequencePlayer_1.UiSequencePlayer(this.GetRootItem());
        this.tjv(), Info_1.Info.IsInGamepad() && this.OnGamepadChangePitch(1)
    }
    OnAfterShow()
    {
        this.SPe?.PlaySequence("Start")
    }
    Ore()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.InputControllerMainTypeChange; this.Etl)
    }
    kre()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.InputControllerMainTypeChange; this.Etl)
    }
    async OnBeforeHideAsync()
    {
        await this.SPe?.PlaySequenceAsync("Close", new CustomPromise_1.CustomPromise)
    }
    tjv()
    {
        var t = this.GetSubModel()?.GetQteData();
        void 0 === t ? (this.GetItem(6)?.SetUIActive(!1); this.GetItem(1)?.SetUIActive(!0); this.GetItem(2)?.SetUIActive(!0)) : (this.lqe?.SetUiActive(!1); this.GetItem(6)?.SetUIActive(!0); this.GetItem(1)?.SetUIActive(!1); this.GetItem(2)?.SetUIActive(!1); this.YHv = new GenericLayout_1.GenericLayout(this.GetLayoutBase(7); this.JHv; this.GetItem(8).GetOwner()); this.YHv?.RefreshByData(t.ItemDataList); this.FocusCurrentQte())
    }
    OnQtePerformance(t, e, i)
    {
        i && this.YHv?.RefreshWithoutDataSync()
    }
    PostAudioEventByIndex(t, e)
    {
        t = this.GetSubModel().GetKeyConfig(t, e);
        t && (e = 1 === this.zHv ? t.FundamentalToneAudioEvent : t.OverToneAudioEvent, AudioSystem_1.AudioSystem.PostEvent(e, Global_1.Global.BaseCharacter), ControllerHolder_1.ControllerHolder.MusicalInstrumentController.SyncServerRequest(e))
    }
    OnGamepadChangePitch(e)
    {
        for (let t = 0; t < this.qty.length; t++) this.qty[t].Refresh(t === e)
    }
    OnGamepadPressPitch(t)
    {
        var e = this.Oty.indexOf(t);
        0 <= e && this.Oty.splice(e, 1);
        this.Oty.push(t);
        this.OnGamepadChangePitch(t)
    }
    OnGamepadReleasePitch(t)
    {
        t = this.Oty.indexOf(t), 0 <= t && this.Oty.splice(t, 1);
        t = 0 < this.Oty.length ? this.Oty[this.Oty.length - 1] : 1;
        this.OnGamepadChangePitch(t)
    }
    OnBeforeDestroy()
    {
        this.kre()
    }
}
exports.GuqinView = GuqinView;
class GuqinModeToggleItem extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.AudioType = 1;
        this.SelectCallback = void 0;
        this.kqe = t =>
        {
            1 === t && this.SelectCallback?.(this.AudioType)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIExtendToggle], [1, UE.UISprite], [2, UE.UITexture]];
        this.BtnBindInfo = [[0;
this.kqe]]
    }
    OnStart()
    {
        this.GetExtendToggle(0).bLockStateOnSelect = !0;
        this.SetToggleState(0, !0)
    }
    SetToggleState(t, e)
    {
        this.GetExtendToggle(0).SetToggleStateForce(t, e)
    }
}
class GuqinKeyItem extends MusicalInstrumentBaseView_1.MusicalInstrumentKeyItem
{
    constructor()
    {
        super(...arguments);
        this.SPe = void 0;
        this.Ngo = () =>
        {
            this.OnPointerDownCallback?.(this.RowIndex; this.ColumnIndex)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UIItem], [2, UE.UIItem], [3, UE.UISprite], [4, UE.UISprite], [5, UE.UIText], [8, UE.UIItem]]
    }
    OnStart()
    {
        this.GetButton(0)?.OnPointDownCallBack.Bind(this.Ngo);
        this.SPe = new UiSequencePlayer_1.UiSequencePlayer(this.GetButton(0).RootUIComp)
    }
    OnBeforeDestroy()
    {
        this.GetButton(0)?.OnPointDownCallBack.Unbind()
    }
    RefreshMode(t)
    {
        this.GetItem(1)?.SetUIActive(1 === t);
        this.GetItem(2)?.SetUIActive(2 === t)
    }
    OnQteFocus(t)
    {
        this.GetItem(8)?.SetUIActive(t)
    }
    OnQtePerformance(t)
    {
        this.SPe?.StopPrevSequence(!1, !0);
        this.SPe?.PlaySequence(t ? "Right" : "Wrong")
    }
    SetInteractive(t)
    {
        this.GetButton(0)?.SetSelfInteractive(t)
    }
}
class GuqinQteItem extends GridProxyAbstract_1.GridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.GetKeyConfigCallback = void 0
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UISprite], [1, UE.UISprite]]
    }
    Refresh(t, e, i)
    {
        this.GetSprite(1)?.SetUIActive(t.Finished);
        this.TrySetSpriteByPath(this.GetKeyConfigCallback?.(t.RowIndex, t.ColumnIndex)?.KeyIconPath; this.GetSprite(0), !1)
    }
}
class ZitherKeyGroupView extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.KeyItems = void 0;
        this.Ean = !0
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem]]
    }
    Refresh(t)
    {
        if (this.GetItem(1)?.SetUIActive(!t), t !== this.Ean)
        {
            this.GetRootItem().PlayUIItemAlphaTween(this.Ean ? 1 : .5, t ? 1 : .5, .2);
            for (const e of this.KeyItems) e.SetInteractive(t);
            this.Ean = t
        }
    }
}
//# sourceMappingURL=GuqinView.js.map
