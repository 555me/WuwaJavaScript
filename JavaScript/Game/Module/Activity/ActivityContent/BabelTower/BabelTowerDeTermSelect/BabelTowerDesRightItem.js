"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.BabelTowerDesRightItem = void 0;
const UE = require("ue");
BabelTowerDeTermById_1 = require("../../../../../../Core/Define/ConfigQuery/BabelTowerDeTermById");
BabelTowerLevelById_1 = require("../../../../../../Core/Define/ConfigQuery/BabelTowerLevelById");
ModelManager_1 = require("../../../../../Manager/ModelManager");
UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase");
LevelSequencePlayer_1 = require("../../../../Common/LevelSequencePlayer");
GridProxyAbstract_1 = require("../../../../Util/Grid/GridProxyAbstract");
LguiUtil_1 = require("../../../../Util/LguiUtil");
GenericScrollViewNew_1 = require("../../../../Util/ScrollView/GenericScrollViewNew");
class BabelTowerDesRightItem extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.OnClickGoBtn = void 0;
        this.OnBuffClick = void 0;
        this.e_c = void 0;
        this.Hev = new Map;
        this.xDo = () =>
        {
            var e = new BuffItem;
            return e.SkipDestroyActor = !0;
            e.OnClickCallBack = e =>
            {
                this.OnBuffClick?.(e)
            }, e
        };
        this.f60 = () =>
        {
            this.OnClickGoBtn?.()
        }
    }
    SetLevelId(e)
    {
        e = BabelTowerLevelById_1.configBabelTowerLevelById.GetConfig(e);
        this.Hev = e ? e.MonstMaxLifeAddRatio : new Map;
        this.Hev.size <= 0 && this.GetItem(9)?.SetUIActive(!1)
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIText], [1, UE.UIItem], [2, UE.UIScrollViewWithScrollbarComponent], [3, UE.UIItem], [4, UE.UIArtText], [5, UE.UITexture], [6, UE.UIText], [7, UE.UIText], [8, UE.UIButtonComponent], [9, UE.UIItem], [10, UE.UIText]];
        this.BtnBindInfo = [[8;
this.f60]]
    }
    OnStart()
    {
        this.e_c = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(2); this.xDo; this.GetItem(3).GetOwner())
    }
    RefreshBuffList(t)
    {
        var e = this.C60();
        i = (this.e_c?.RefreshByData(e, () =>
        {
            if (t && 0 < t)
                for (const e of this.e_c.GetScrollItemList())
                    if (e.DeTermId === t)
                    {
                        this.e_c.LateScrollTo(e.GetRootItem(), () =>
                        {
                            e.PlayStartSequence()
                        });
                        break
                    }
        }), e.length);
        this.pz0(i);
        this.GetItem(1)?.SetUIActive(e.length <= 0);
        this.jev(e)
    }
    jev(t)
    {
        if (t.length <= 0) this.$ev("");
        else
        {
            let e = 0;
            for (const r of t)
            {
                var i = BabelTowerDeTermById_1.configBabelTowerDeTermById.GetConfig(r);
                i && (e += i.Star)
            }
            t = this.wov(e);
            void 0 !== t ? this.$ev(t / 100 + 100 + "") : this.$ev("")
        }
    }
    wov(e)
    {
        var t = this.Hev.get(e);
        if (void 0 !== t) return t;
        let i = -1 / 0;
        for (const r of this.Hev.keys()) r > i && (i = r);
        return i !== -1 / 0 && e > i ? this.Hev.get(i) : void 0
    }
    $ev(e)
    {
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(10), "Babelstar_xueliang", e)
    }
    ScrollToDeTerm(e)
    {
        this.e_c && 0 !== e && 0 <= (e = this.C60().indexOf(e)) && this.e_c.ScrollToTopByIndex(e)
    }
    C60()
    {
        const i = ModelManager_1.ModelManager.BabelTowerModel.DeTermSelectInfo;
        var e, t;
        r = [];
        for ([e, t] of i) 0 === e || 2 !== t.State && 3 !== t.State || r.push(e);
        return r.sort((e, t) =>
        {
            e = i.get(e);
            t = i.get(t);
            return e && t ? t.SelectIndex - e.SelectIndex : 0
        }), r
    }
    SetStarNum(e)
    {
        var t = this.GetArtText(4);
        t && t.SetText((e < 10 ? "0" : "") + e)
    }
    SetMaxRecordText(e)
    {
        var t = this.GetText(7);
        t && t.SetText(e + "")
    }
    SetColorBg(e)
    {
        this.GetTexture(5)?.SetColor(e)
    }
    SetDifficultyText(e)
    {
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(6), e)
    }
    pz0(e)
    {
        var t = this.GetText(0);
        t && LguiUtil_1.LguiUtil.SetLocalTextNew(t, "BabelLoad_Quantity", e)
    }
}
exports.BabelTowerDesRightItem = BabelTowerDesRightItem;
class BuffItem extends GridProxyAbstract_1.GridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.DeTermId = 0;
        this.OnClickCallBack = void 0;
        this.OnBuffStateChange = void 0;
        this.SPe = void 0;
        this.YP = () =>
        {
            this.OnClickCallBack?.(this.DeTermId)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UITexture], [2, UE.UITexture], [3, UE.UIText], [4, UE.UIText]];
        this.BtnBindInfo = [[0;
this.YP]]
    }
    OnStart()
    {
        this.RootItem && (this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem))
    }
    Refresh(e, t, i)
    {
        this.DeTermId = e;
        var r;
        e = BabelTowerDeTermById_1.configBabelTowerDeTermById.GetConfig(e);
        e && ((r = this.GetText(3)) && LguiUtil_1.LguiUtil.SetLocalTextNew(r, e.DesText), (r = this.GetText(4)) && r.SetText(e.Star + ""), (r = this.GetTexture(2)) && this.SetTextureByPath(e.Texture, r); e = this.GetTexture(1)) && e.SetUIActive(i % 2 == 0)
    }
    PlayStartSequence()
    {
        this.SPe && this.SPe.PlayOrReplaySequenceByName("Start")
    }
    PlayCloseSequence()
    {
        this.SPe && this.SPe.PlayOrReplaySequenceByName("Close")
    }
}
//# sourceMappingURL=BabelTowerDesRightItem.js.map
