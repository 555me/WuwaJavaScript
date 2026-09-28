"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MapTileMgr = void 0;
const puerts_1 = require("puerts");
UE = require("ue");
Log_1 = require("../../../../../../Core/Common/Log");
ConfigCommon_1 = require("../../../../../../Core/Config/ConfigCommon");
ResourceSystem_1 = require("../../../../../../Core/Resource/ResourceSystem");
DataTableUtil_1 = require("../../../../../../Core/Utils/DataTableUtil");
Vector_1 = require("../../../../../../Core/Utils/Math/Vector");
Vector2D_1 = require("../../../../../../Core/Utils/Math/Vector2D");
StringUtils_1 = require("../../../../../../Core/Utils/StringUtils");
EventDefine_1 = require("../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../Common/Event/EventSystem");
GlobalData_1 = require("../../../../../GlobalData");
LevelConditionRegistry_1 = require("../../../../../LevelGamePlay/LevelConditions/LevelConditionRegistry");
ConfigManager_1 = require("../../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../../Manager/ModelManager");
UiLayer_1 = require("../../../../../Ui/UiLayer");
ColorUtils_1 = require("../../../../../Utils/ColorUtils");
LguiUtil_1 = require("../../../../Util/LguiUtil");
MapDefine_1 = require("../../../MapDefine");
MapUtil_1 = require("../../../MapUtil");
MapLogger_1 = require("../../../Misc/MapLogger");
MapTileItem_1 = require("./MapTile/MapTileItem");
FAKE_TILE_COUNT = 3;
MAP_TILE_COMMON = "T_CommonDefault_UI";
MAX_COLOR = 255;
FOG_TEXTURE_NAME = new UE.FName("FogTexture");
HD_TEXTURE_NAME = new UE.FName("HDTexture");
HD_SCALAR_NAME = new UE.FName("UseHDPicture");
FOG_MASK_1 = new UE.FName("FogMask");
FOG_MASK_2 = new UE.FName("FogMask2");
FOG_TEXTURE_1 = FOG_TEXTURE_NAME;
FOG_TEXTURE_2 = new UE.FName("FogTexture2");
FOG_UNLOCK_CENTERX_NAME = new UE.FName("CenterX");
FOG_UNLOCK_CENTERY_NAME = new UE.FName("CenterY");
DTPATH_AREA_ID_TO_MASK_CODE = "/Game/Aki/Data/PathLine/FogLine/DT_AreaToMaskCode.DT_AreaToMaskCode";
DTPATH_FOG_AREA_ID = "/Game/Aki/Data/PathLine/FogLine/DT_FogToArea.DT_FogToArea";
V2FogPath = "/Game/Aki/UI/UIResources/UIWorldMap/Image/FogTilesV2";
V2FogMiniPath = "/Game/Aki/UI/UIResources/UIWorldMap/Image/FogTilesV2Mini";
class FogOpenParams
{
    constructor()
    {
        this.ExtraHdMapTileIndex = -1;
        this.MapTileIndex = -1;
        this.Channel = 0;
        this.ChannelV2 = 0
    }
}
class MapTileMgr
{
    constructor(i)
    {
        this.qUi = void 0;
        this.pfc = [];
        this.J__ = void 0;
        this.GUi = void 0;
        this.vKs = void 0;
        this.o1g = [];
        this.OUi = void 0;
        this.wUi = new Map;
        this.AUi = void 0;
        this.OpenFogSet = void 0;
        this.Rbc = -1;
        this.xUi = void 0;
        this.Abc = 0;
        this.kUi = void 0;
        this.FUi = void 0;
        this.VUi = void 0;
        this.HUi = void 0;
        this.dil = !1;
        this.jUi = void 0;
        this.tzs = void 0;
        this.MKs = void 0;
        this.SKs = 0;
        this.PUi = 2;
        this._Ui = 0;
        this.z3t = 0;
        this.WUi = new UE.Color(0, 0, 0, MAX_COLOR);
        this.ish = new UE.Color(0, 0, 0, 0);
        this.lPn = new Map;
        this.DPn = new Map;
        this.RPn = -1;
        this.MapOffset = void 0;
        this.FakeOffset = 0;
        this.KUi = Number.MAX_SAFE_INTEGER;
        this.QUi = Number.MAX_SAFE_INTEGER;
        this.XUi = Number.MAX_SAFE_INTEGER;
        this.$Ui = Number.MAX_SAFE_INTEGER;
        this.JUi = void 0;
        this.zUi = void 0;
        this.ZUi = void 0;
        this.eAi = !1;
        this.L7s = void 0;
        this.D7s = void 0;
        this.EKs = void 0;
        this.Ata = 1;
        this.yua = void 0;
        this.Iua = void 0;
        this.h8l = void 0;
        this.Yfe = !1;
        this.Cfc = 1;
        this.TLc = [];
        this.vv1 = void 0;
        this.TotalTileSize = Vector2D_1.Vector2D.Create();
        this.x1g = !0;
        this.ipC = new Map;
        this.mYS = new Map;
        this.tAi = () =>
        {
            this.o1g.forEach(i =>
            {
                i.GetOwner()?.K2_DestroyActor()
            });
            this.o1g.length = 0;
            this.LoadMapBorder()
        };
        this.bLc = () =>
        {
            var i = 2 * (this.qUi.length - 1) + 1;
            if (!(this.TLc.length <= i))
                for (let i = 0; i < this.qUi.length; i++)
                {
                    var t = this.TLc[2 * i];
                    e = this.TLc[2 * i + 1];
                    this.nzs(this.qUi[i], t, e)
                }
        };
        this.R90 = () =>
        {
            this.RPn = -1
        };
        this.Vhl = i =>
        {
            this.OpenFogSet && (this.OpenFogSet.add(i); this.UpdateOpenArea())
        };
        this.Hhl = i =>
        {
            if (this.OpenFogSet)
            {
                this.OpenFogSet.clear();
                for (const t of i.keys()) this.OpenFogSet.add(t);
                this.UpdateOpenArea()
            }
        };
        this.nAi = i =>
        {
            if (this.zUi && 0 !== this.zUi.length && this.qUi)
                for (const e of this.zUi)
                {
                    var t = e.MapTileIndex;
                    0 <= t && t < this.qUi.length && (t = this.qUi[t]; 2 === this.Ata ? this.Cil(t, e.ChannelV2, i) : this.sAi(t, e.Channel, i))
                }
        };
        this.iF0 = void 0;
        this.rF0 = void 0;
        this.Ata = i.MapVersion;
        2 === this.Ata && (this.yua = ResourceSystem_1.ResourceSystem.Load(DTPATH_AREA_ID_TO_MASK_CODE, UE.DataTable, "Ui.MapUi"); this.Iua = ResourceSystem_1.ResourceSystem.Load(DTPATH_FOG_AREA_ID, UE.DataTable, "Ui.MapUi"));
        this.kUi = i.MapRootItem;
        this.L7s = UE.NewArray(UE.UIItem);
        this.L7s.Add(this.kUi);
        this.D7s = (0, puerts_1.$ref)(this.L7s);
        this.FUi = i.TileContainer;
        this.VUi = i.TileTexture;
        this.HUi = i.SubMapContainer;
        this.dil = !1;
        this.jUi = i.SubMapTexture;
        this.MKs = i.SubMapContainer?.GetOwner().GetComponentByClass(UE.LGUIPlayTweenComponent.StaticClass());
        this.SKs = i.SubMapContainer?.GetOwner().GetComponentByClass(UE.UISprite.StaticClass())?.GetAlpha();
        this.tzs = i.SubMapMask;
        this.tzs?.SetWidth(MapDefine_1.DETAIL_TILE_REALSIZE);
        this.tzs?.SetHeight(MapDefine_1.DETAIL_TILE_REALSIZE);
        this.VUi.SetColor(this.WUi);
        this.PUi = i.MapType;
        this._Ui = i.MapId;
        this.z3t = i.InstanceDungeonId, i.PreloadTiles && (this.wUi = i.PreloadTiles);
        this.Cfc = i.Gravity ?? 1;
        this.h8l = i
    }
    aAi()
    {
        this.qUi = [];
        this.J__ = [];
        this.GUi = [];
        this.vKs = [];
        this.AUi = [];
        this.MapOffset = new UE.Vector4(0, 0, 0, 0);
        this.FakeOffset = 0;
        this.rpC()
    }
    Initialize()
    {
        this.aAi();
        this.dde()
    }
    rpC()
    {
        this.ipC.clear(), (ConfigManager_1.ConfigManager.MapConfig.GetAllSubMapConfig() ?? []).forEach(e =>
        {
            e.MiniMapTilePath.forEach(i =>
            {
                var t = e.Area.map(i =>
                {
                    i = ConfigManager_1.ConfigManager.AreaConfig.GetAreaInfo(i);
                    return ModelManager_1.ModelManager.AreaModel.GetAreaId(i, 2)
                });
                this.ipC.set(i, t)
            })
        })
    }
    async OnChangeTilesAsync(i, t, e)
    {
        if (!(this.z3t !== t || this.Cfc !== e)) return MapLogger_1.MapLogger.Debug(64, "地图系统->切换地图地块失败， 地图参数没有发生变化", ["InstanceDungeonIdInner";
this.z3t], ["instanceId", t], ["MapId", i], ["MapGravity";
this.Cfc], ["gravity", e]), new Promise(i =>
        {
            i()
        });
        this._Ui = i;
        this.z3t = t;
        this.Cfc = e, await this.RebuildTilesAsync()
    }
    async RebuildTilesAsync()
    {
        this.vfc();
        this.yfc();
        this.aAi();
        this.OnMapSetUp(), await this.LoadMapBorder()
    }
    vfc()
    {
        this.qUi.forEach(i =>
        {
            i.SetTexture(void 0);
            2 === this.Ata ? (i.SetCustomMaterialTextureParameter(FOG_TEXTURE_1, void 0); i.SetCustomMaterialTextureParameter(FOG_TEXTURE_2, void 0)) : i.SetCustomMaterialTextureParameter(FOG_TEXTURE_NAME, void 0);
            i.SetCustomMaterialTextureParameter(HD_TEXTURE_NAME, void 0);
            this.VUi !== i && this.Sfc(i)
        });
        this.qUi = void 0
    }
    Sfc(i)
    {
        i.SetUIActive(!1);
        this.pfc.push(i)
    }
    Mfc()
    {
        var i;
        return 0 < this.pfc.length ? ((i = this.pfc.shift()).SetUIActive(!0), i) : LguiUtil_1.LguiUtil.CopyItem(this.VUi; this.FUi)
    }
    yfc()
    {
        this.AUi && (this.AUi.splice(0; this.AUi.length); this.AUi = void 0);
        this.yKs();
        this.J__.forEach(i =>
        {
            i.ReleaseLoadHandle()
        });
        this.J__.length = 0;
        this.HUi?.SetAlpha(this.SKs);
        this.HUi?.SetUIActive(!1);
        this.dil = !1;
        this.o1g.forEach(i =>
        {
            i.GetOwner()?.K2_DestroyActor()
        });
        this.o1g.length = 0;
        this.Rbc = -1
    }
    Dispose()
    {
        this.Cde();
        this.yfc();
        this.vfc();
        this.pfc.forEach(i =>
        {
            this.VUi !== i && i.GetOwner()?.K2_DestroyActor()
        });
        this.GUi.forEach(i =>
        {
            i.SetTexture(void 0);
            this.jUi !== i && i.GetOwner()?.K2_DestroyActor()
        });
        ModelManager_1.ModelManager.RegionalTerminalModel.CurrentAreaMapGroupId = 0;
        this.pfc.length = 0;
        this.qUi = void 0;
        this.J__ = void 0;
        this.GUi = void 0;
        this.mYS.clear();
        this.vKs = void 0;
        this.Yfe = !0
    }
    dde()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.MapOpenFogChange; this.Vhl), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.MapOpenFogFullUpdate; this.Hhl);
        1 === this.PUi && (EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.MiniMapForceUpdate; this.bLc), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.MultiMapUnlockChanged; this.R90));
        this.OUi = new LevelConditionRegistry_1.ConditionPassCallback(this.tAi);
        for (const t of ConfigManager_1.ConfigManager.MapConfig.GetMapBorderConfigList())
        {
            var i = t.ConditionId;
            0 < i && LevelConditionRegistry_1.LevelConditionRegistry.RegisterConditionGroup(i; this.OUi)
        }
    }
    Cde()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.MapOpenFogChange; this.Vhl), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.MapOpenFogFullUpdate; this.Hhl);
        1 === this.PUi && (EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.MiniMapForceUpdate; this.bLc), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.MultiMapUnlockChanged; this.R90));
        for (const t of ConfigManager_1.ConfigManager.MapConfig.GetMapBorderConfigList())
        {
            var i = t.ConditionId;
            0 < i && LevelConditionRegistry_1.LevelConditionRegistry.UnRegisterConditionGroup(i; this.OUi)
        }
    }
    GetMapTiles()
    {
        return this.qUi
    }
    GetMapTileItems()
    {
        return this.J__
    }
    OnMapSetUp()
    {
        var i;
        1 !== this.PUi || ConfigManager_1.ConfigManager.WorldMapConfig.IsMapInWorld(this._Ui) ? (this.eAi = !0; this.hAi(); this.lAi(); i = ConfigManager_1.ConfigManager.MapConfig?.GetMultiMapAreaConfigList(); this.lPn.clear(), i?.forEach(i =>
        {
            i.MapConfigId === this._Ui && i.GravityFlip === this.Cfc && this.lPn.set(i.Block, i)
        }); i = ConfigManager_1.ConfigManager.MapConfig?.GetAllSubMapConfig(); this.DPn.clear(), i?.forEach(t =>
        {
            t.MapId === this._Ui && t.Area.forEach(i =>
            {
                this.DPn.set(i, t.Id)
            })
        }); this.KUi = Number.MAX_SAFE_INTEGER; this.QUi = Number.MAX_SAFE_INTEGER; i = ConfigManager_1.ConfigManager.WorldMapConfig.GetAkiMapConfig(this._Ui); i = MapDefine_1.MINI_MAP_DEFAULT_SCALE / i.LittleMapDefaultScale; this.tzs?.SetWidth(MapDefine_1.DETAIL_TILE_REALSIZE * i); this.tzs?.SetHeight(MapDefine_1.DETAIL_TILE_REALSIZE * i), void 0 !== (i = ModelManager_1.ModelManager.RegionalTerminalModel.GetAreaMapGroupIdByInstanceId(this.z3t)) ? (ModelManager_1.ModelManager.RegionalTerminalModel.CurrentAreaMapGroupId = i; this.x1g = !1) : (ModelManager_1.ModelManager.RegionalTerminalModel.CurrentAreaMapGroupId = 0; this.x1g = !0)) : this.eAi = !1
    }
    _Ai(i, t)
    {
        return 1 === this.PUi ? t : i
    }
    hAi()
    {
        this.OpenFogSet = new Set;
        for (var [i] of ModelManager_1.ModelManager.MapModel.GetAllUnlockedFogs()) this.OpenFogSet.add(i)
    }
    static ShouldLoadTileByFilter(i, t)
    {
        return !t || !i || 0 === i.length || i.some(i => t.includes(i))
    }
    Efc()
    {
        var i = ConfigManager_1.ConfigManager.MapConfig.GetAllTileConfigByMapId(this._Ui);
        t = (this.AUi.splice(0; this.AUi.length); 2 === this.PUi ? ModelManager_1.ModelManager.WorldMapModel.GetDisplayAreaList(this._Ui) : void 0);
        for (const r of i)
            if (!StringUtils_1.StringUtils.IsEmpty(r.MapTilePath) && this.Cfc === r.GravityFlip && MapTileMgr.ShouldLoadTileByFilter(r.TileLoadFilterByArea, t))
            {
                var e = ModelManager_1.ModelManager.MapModel.CheckUnlockMapBlockIds(r.Block; this.Cfc; this._Ui);
                s = r.MapTilePath.split("/");
                s = s[s.length - 1];
                let i = "";
                t = "";
                t = 0 !== e ? (e = ConfigManager_1.ConfigManager.MapConfig.GetUnlockMapTileConfigById(e); i = ConfigManager_1.ConfigManager.MapConfig.GetUiResourcePathById(e.MapTilePath), ConfigManager_1.ConfigManager.MapConfig.GetUiResourcePathById(e.MiniMapTilePath)) : (i = ConfigManager_1.ConfigManager.MapConfig.GetUiResourcePathById(r.MapTilePath), ConfigManager_1.ConfigManager.MapConfig.GetUiResourcePathById(r.MiniMapTilePath));
                var e = ConfigManager_1.ConfigManager.MapConfig.GetUiResourcePathById(r.HdMapTilePath);
                a = this._Ai(i, t);
                h = ConfigManager_1.ConfigManager.MapConfig.GetUiResourcePathById(r.FogTilePath);
                _ = ConfigManager_1.ConfigManager.MapConfig.GetUiResourcePathById(r.MiniFogTilePath);
                h = this._Ai(h, _);
                this.AUi.push(
                {
                    MapTilePath: a,
                    HdMapTilePath: e,
                    FogTilePath: h,
                    MapTileName: s
                })
            }
    }
    Ifc()
    {
        this.OnCalTotalTileNum();
        let t = 0;
        i = 0;
        if (1 === this.PUi)
        {
            t = 4;
            this.GUi.length = 0;
            this.GUi.push(this.jUi);
            for (let i = 1; i < t;
                ++i)
            {
                var e = LguiUtil_1.LguiUtil.CopyItem(this.jUi; this.HUi);
                this.GUi.push(e)
            }
        }
        else
        {
            i = this.xUi.MaxX - this.xUi.MinX + 1 + 2 * FAKE_TILE_COUNT;
            var s = this.xUi.MaxY - this.xUi.MinY + 1 + 2 * FAKE_TILE_COUNT;
            t = i * s
        }
        this.qUi.length = 0;
        this.VUi.SetUIActive(!0);
        this.qUi.push(this.VUi);
        this.J__.length = 0;
        for (let i = 1; i < t;
            ++i)
        {
            var a = this.Mfc();
            this.qUi.push(a)
        }
        return [t, i]
    }
    static S1M(i, t)
    {
        return [Math.max(i, -1), 1 - Math.min(t, 1)]
    }
    Tfc(i)
    {
        var [t, e] = MapTileMgr.S1M(i.MaxX, i.MinX), [s, a] = MapTileMgr.S1M(i.MaxY, i.MinY);
        h = Math.max(t, e);
        _ = Math.max(s, a);
        this.kUi.SetWidth(2 * h * MapDefine_1.DETAIL_TILE_REALSIZE);
        this.kUi.SetHeight(2 * _ * MapDefine_1.DETAIL_TILE_REALSIZE);
        this.MapOffset.Set(Math.max(0, t - e) * MapDefine_1.DETAIL_TILE_REALSIZE * 2, Math.max(0, e - t) * MapDefine_1.DETAIL_TILE_REALSIZE * 2, Math.max(0, a - s) * MapDefine_1.DETAIL_TILE_REALSIZE * 2, Math.max(0, s - a) * MapDefine_1.DETAIL_TILE_REALSIZE * 2);
        this.FakeOffset = MapDefine_1.DETAIL_TILE_REALSIZE * FAKE_TILE_COUNT;
        2 === this.PUi && void 0 !== ModelManager_1.ModelManager.WorldMapModel.GetDisplayAreaList(this._Ui) && this.UpdateDraggableParams(i)
    }
    lAi()
    {
        this.Efc();
        var [, i] = this.Ifc();
        t = (this.Abc = i, new Map);
        const e = this._Ui;
        for (const r of this.AUi)
        {
            var s = this.bUi(r.MapTileName);
            if (2 === this.Ata)
            {
                var a = `${e}_${s.X}_` + s.Y;
                a = DataTableUtil_1.DataTableUtil.GetDataTableRow(this.Iua, a);
                let i = V2FogPath;
                1 === this.PUi && (i = V2FogMiniPath), a && (a.IsFogP1 && (r.FogTilePath = `${i}/T_FogTiles_${e}_${s.X}_${s.Y}_UI_p1.T_FogTiles_${e}_${s.X}_${s.Y}_UI_p1`), a.IsFogP2) && (r.FogTilePath2 = `${i}/T_FogTiles_${e}_${s.X}_${s.Y}_UI_p2.T_FogTiles_${e}_${s.X}_${s.Y}_UI_p2`)
            }
            t.set(s.X + "_" + s.Y, r)
        }
        var h;
        _ = Vector2D_1.Vector2D.Create();
        for (let i = 0; i < this.qUi.length; i++)
        {
            const n = this.qUi[i];
            if (n.SetWidth(MapDefine_1.DETAIL_TILE_SPACE); n.SetHeight(MapDefine_1.DETAIL_TILE_SPACE); 2 === this.Ata && (n.SetCustomMaterialVectorParameter(FOG_MASK_1, new UE.LinearColor(0, 0, 0, 0)); n.SetCustomMaterialVectorParameter(FOG_MASK_2, new UE.LinearColor(0, 0, 0, 0))); 1 === this.PUi) this.uAi(n);
            else
            {
                const [o, M] = this.Pbc(i);
                l = (_.X = (o - .5) * MapDefine_1.DETAIL_TILE_SPACE; _.Y = (M - .5) * MapDefine_1.DETAIL_TILE_SPACE; n.SetAnchorOffset(_.ToUeVector2D()), GlobalData_1.GlobalData.IsPlayInEditor && n.GetOwner()?.SetActorLabel(`X:${o}_Y:` + M), t.get(o + "_" + M));
                l && (GlobalData_1.GlobalData.IsPlayInEditor && n.GetOwner()?.SetActorLabel(l.MapTileName); n.SetCustomMaterialScalarParameter(HD_SCALAR_NAME, 0); h = {
                    TileX: o,
                    TileY: M,
                    AnchorOffset: _,
                    LoadMapTileCallBack: i =>
                    {
                        var t;
                        n.SetTexture(i);
                        2 === this.Ata ? (t = `${e}_${o}_` + M, (t = DataTableUtil_1.DataTableUtil.GetDataTableRow(this.Iua, t)) && (t.IsFogP1 && this.gil(n, l.FogTilePath, 1), t.IsFogP2) && this.gil(n, l.FogTilePath2, 2)) : StringUtils_1.StringUtils.IsEmpty(l.FogTilePath) ? n.SetColor(this.WUi) : (void 0 === i && Log_1.Log.CheckError() && Log_1.Log.Error("Map", 64, "[地图系统]->loadCallback 切块贴图为空", ["MapId", e], ["TileX", o], ["TileY", M], ["assetData", l]); this.cAi(n, l.FogTilePath))
                    },
                    AssetData: l,
                    FogDefaultColor: this.WUi,
                    MapType: this.PUi,
                    MapTile: n,
                    MapId: e
                }; h = new MapTileItem_1.MapTileItem(h); this.J__.push(h))
            }
        }
        1 !== this.PUi && this.Tfc(this.xUi)
    }
    Pbc(i)
    {
        var t = Math.ceil((i + 1) / this.Abc);
        return [i - (t - 1) * this.Abc + this.xUi.MinX - FAKE_TILE_COUNT, -(t - 1) + this.xUi.MaxY + FAKE_TILE_COUNT]
    }
    bUi(i)
    {
        i = i.split("_");
        return {
            X: UE.KismetStringLibrary.Conv_StringToInt(i[2]),
            Y: UE.KismetStringLibrary.Conv_StringToInt(i[3])
        }
    }
    cAi(i, t, e)
    {
        const s = i;
        this.rsh(t; i =>
        {
            i ? this.uAi(s, i) : s.SetColor(this.WUi), e && e()
        })
    }
    gil(i, t, e, s)
    {
        const a = i;
        this.rsh(t; i =>
        {
            i ? this.uAi(a, i, e) : a.SetColor(this.WUi), s && s()
        })
    }
    osh(i, t, e; s = 1)
    {
        const a = i;
        this.rsh(t; i =>
        {
            i ? this.nsh(a, i, s) : a.SetColor(this.ish), e && e()
        })
    }
    rsh(i, t)
    {
        var e = this.wUi.get(i);
        e ? t(e) : ResourceSystem_1.ResourceSystem.LoadAsync(i, UE.Texture, t, 102, "Ui.MapUi")
    }
    async LoadMapBorder()
    {
        this.o1g.forEach(i =>
        {
            i.GetOwner()?.K2_DestroyActor()
        });
        this.o1g.length = 0;
        var i = ModelManager_1.ModelManager.MapModel.GetCurMapBorderConfig(this._Ui; this.z3t; this.PUi; this.Cfc);
        void 0 !== i && (i = i.PrefabPaths, await Promise.all(i.map(async i => LguiUtil_1.LguiUtil.LoadPrefabByAsync(i; this.kUi))).then(i =>
        {
            this.Yfe ? i.forEach(i =>
            {
                i?.K2_DestroyActor()
            }) : i.forEach(i =>
            {
                i && ((i = i.GetComponentByClass(UE.UIItem.StaticClass())).SetAnchorOffset(new UE.Vector2D(0, 0)); this.o1g.push(i))
            })
        }))
    }
    UpdateMinimapTiles(i)
    {
        if (1 === this.PUi && this.eAi)
        {
            var t = MapUtil_1.MapUtil.GetTilePosition(i, .5);
            e = t.X;
            t = t.Y;
            s = ModelManager_1.ModelManager.AreaModel.GetCurrentAreaId();
            a = this.DPn.has(s) ? this.DPn.get(s) : 0;
            h = this.RPn !== a;
            if (!(Math.abs(this.XUi - i.X) < MapDefine_1.MINI_MAP_UPDATE_GAP * MapDefine_1.UNIT && Math.abs(this.$Ui - i.Y) < MapDefine_1.MINI_MAP_UPDATE_GAP * MapDefine_1.UNIT && this.KUi === e && this.QUi === t) || h)
            {
                this.TLc = [e, t, e - 1, t, e, t - 1, e - 1, t - 1];
                var _ = this.izs(i, e, t);
                r = (this.rzs(this.qUi; this.TLc, _), 0 !== a && void 0 !== a && void 0 !== this.HUi && ModelManager_1.ModelManager.MapModel.CheckUnlockMultiMapIds(a));
                if (r)
                {
                    this.rzs(this.GUi; this.TLc, _);
                    for (let i = 0; i < this.GUi.length; i++)
                    {
                        var n = this.TLc[2 * i];
                        o = this.TLc[2 * i + 1];
                        if (0 < _[i].R)
                        {
                            n = (n - .5 - .5 + _[i].B + _[i].R / 2) * MapDefine_1.DETAIL_TILE_SPACE;
                            o = (o - .5 + .5 - _[i].A - _[i].G / 2) * MapDefine_1.DETAIL_TILE_SPACE;
                            this.tzs?.SetAnchorOffset(new UE.Vector2D(n, o));
                            break
                        }
                    }
                }
                if (this.HUi?.SetUIActive(r); this.dil = r; this.KUi !== e || this.QUi !== t || h)
                {
                    this.KUi = e;
                    this.QUi = t;
                    for (let i = 0; i < this.qUi.length; i++)
                    {
                        var M = this.TLc[2 * i];
                        l = this.TLc[2 * i + 1];
                        r && this.ozs(this.GUi[i], M, l, a, s);
                        this.nzs(this.qUi[i], M, l)
                    }
                    r ? EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.WorldMapSubMapChanged, a) : EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.WorldMapSubMapChanged, 0);
                    this.RPn = a ?? 0
                }
            }
        }
    }
    ozs(e, s, a, i, t)
    {
        this.mYS.delete(e);
        var h = ConfigManager_1.ConfigManager.MapConfig.GetTileConfig(s.toString() + "_" + a.toString(); this._Ui; this.Cfc);
        if (!h || StringUtils_1.StringUtils.IsEmpty(h.MapTilePath)) e.SetColor(this.ish);
        else
        {
            var _ = ConfigManager_1.ConfigManager.MapConfig.GetSubMapConfigById(i);
            if (_)
                if (ModelManager_1.ModelManager.MapModel.CheckUnlockMultiMapIds(i))
                {
                    _ = _.MiniMapTilePath.find(i => i.includes(s + "_" + a));
                    if (_)
                    {
                        this.mYS.set(e, _);
                        _ = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(_);
                        if (StringUtils_1.StringUtils.IsEmpty(_)) Log_1.Log.CheckError() && Log_1.Log.Error("Map", 35, "UpdateMinimapTiles 多层地图小地图获取地图块资源为空", ["x", s], ["y", a], ["MultiMapId", i], ["AreaId", t]);
                        e.SetColor(this.ish);
                        else if (2 === this.Ata)
                        {
                            i = this._Ui + `_${s}_` + a;
                            const r = DataTableUtil_1.DataTableUtil.GetDataTableRow(this.Iua, i);
                            ResourceSystem_1.ResourceSystem.LoadAsync(_, UE.Texture; t =>
                            {
                                if (t)
                                    if (e.SetTexture(t), r && (r.IsFogP1 || r.IsFogP2))
                                    {
                                        e.SetColor(this.WUi);
                                        let i = V2FogPath;
                                        1 === this.PUi && (i = V2FogMiniPath), r.IsFogP1 && (t = `${i}/T_FogTiles_${this._Ui}_${s}_${a}_UI_p1.T_FogTiles_${this._Ui}_${s}_${a}_UI_p1`; this.osh(e, t, void 0, 1)), r.IsFogP2 && (t = `${i}/T_FogTiles_${this._Ui}_${s}_${a}_UI_p2.T_FogTiles_${this._Ui}_${s}_${a}_UI_p2`; this.osh(e, t, void 0, 2))
                                    }
                                else e.SetColor(this.WUi)
                            }, 100, "Ui.MapUi")
                        }
                        else
                        {
                            t = ConfigManager_1.ConfigManager.MapConfig.GetUiResourcePathById(h.MiniFogTilePath);
                            i = ConfigManager_1.ConfigManager.MapConfig.GetUiResourcePathById(h.FogTilePath);
                            const n = this._Ai(i, t);
                            ResourceSystem_1.ResourceSystem.LoadAsync(_, UE.Texture; i =>
                            {
                                i && (e.SetTexture(i), StringUtils_1.StringUtils.IsEmpty(n) ? e.SetColor(this.WUi) : this.osh(e, n, void 0))
                            }, 100, "Ui.MapUi")
                        }
                    }
                    else e.SetColor(this.ish)
                }
            else e.SetColor(this.ish);
            else e.SetColor(this.ish)
        }
    }
    nzs(e, s, a)
    {
        var h = ConfigManager_1.ConfigManager.MapConfig.GetTileConfig(s.toString() + "_" + a.toString(); this._Ui; this.Cfc);
        if (h && !StringUtils_1.StringUtils.IsEmpty(h.MapTilePath))
        {
            var _ = ModelManager_1.ModelManager.MapModel.CheckUnlockMapBlockIds(h.Block; this.Cfc; this._Ui);
            let i = "";
            t = "";
            t = 0 !== _ ? (_ = ConfigManager_1.ConfigManager.MapConfig.GetUnlockMapTileConfigById(_); i = ConfigManager_1.ConfigManager.MapConfig.GetUiResourcePathById(_.MapTilePath), ConfigManager_1.ConfigManager.MapConfig.GetUiResourcePathById(_.MiniMapTilePath)) : (i = ConfigManager_1.ConfigManager.MapConfig.GetUiResourcePathById(h.MapTilePath), ConfigManager_1.ConfigManager.MapConfig.GetUiResourcePathById(h.MiniMapTilePath));
            _ = this._Ai(i, t);
            if (2 === this.Ata)
            {
                var r = this._Ui + `_${s}_` + a;
                const n = DataTableUtil_1.DataTableUtil.GetDataTableRow(this.Iua, r);
                ResourceSystem_1.ResourceSystem.LoadAsync(_, UE.Texture; t =>
                {
                    if (t?.IsValid() && (e.SetTexture(t), n))
                    {
                        let i = V2FogPath;
                        1 === this.PUi && (i = V2FogMiniPath), n.IsFogP1 && (t = `${i}/T_FogTiles_${this._Ui}_${s}_${a}_UI_p1.T_FogTiles_${this._Ui}_${s}_${a}_UI_p1`; this.gil(e, t, 1)), n.IsFogP2 && (t = `${i}/T_FogTiles_${this._Ui}_${s}_${a}_UI_p2.T_FogTiles_${this._Ui}_${s}_${a}_UI_p2`; this.gil(e, t, 2))
                    }
                }, 100, "Ui.MapUi")
            }
            else
            {
                r = ConfigManager_1.ConfigManager.MapConfig.GetUiResourcePathById(h.FogTilePath);
                h = ConfigManager_1.ConfigManager.MapConfig.GetUiResourcePathById(h.MiniFogTilePath);
                const o = this._Ai(r, h);
                ResourceSystem_1.ResourceSystem.LoadAsync(_, UE.Texture; i =>
                {
                    i?.IsValid() && (e.SetTexture(i), StringUtils_1.StringUtils.IsEmpty(o) ? e.SetColor(this.WUi) : this.cAi(e, o))
                }, 100, "Ui.MapUi")
            }
        }
    }
    izs(i, t, e)
    {
        var s = Vector2D_1.Vector2D.Create(i);
        t = (s.DivisionEqual(MapDefine_1.DETAIL_TILE_REALSIZE * MapDefine_1.UNIT), s.X - t + 1);
        s = s.Y + e;
        e = (this.XUi = i.X; this.$Ui = i.Y, MapDefine_1.MINI_MAP_RADIUS / MapDefine_1.DETAIL_TILE_REALSIZE);
        i = Math.min(t + e, 1);
        a = Math.max(t - e, 0);
        h = Math.min(s + e, 1);
        _ = Math.max(s - e, 0);
        i = new UE.LinearColor(i - a, h - _, a, _);
        h = new UE.LinearColor(2 * e - i.R, i.G, Math.min(1 - e + t, 1), _);
        t = new UE.LinearColor(i.R, 2 * e - i.G, a, Math.max(s - e - 1, 0));
        return [i, h, t, new UE.LinearColor(h.R, t.G, h.B, t.A)]
    }
    rzs(t, e, s)
    {
        var a = Vector2D_1.Vector2D.Create();
        for (let i = 0; i < t.length; i++)
        {
            var h = t[i];
            _ = (h.SetWidth(Math.max(s[i].R * MapDefine_1.DETAIL_TILE_REALSIZE, 0)); h.SetHeight(Math.max(s[i].G * MapDefine_1.DETAIL_TILE_REALSIZE, 0)), e[2 * i]);
            r = e[2 * i + 1];
            a.X = (_ - .5 - .5 + s[i].B + s[i].R / 2) * MapDefine_1.DETAIL_TILE_SPACE;
            a.Y = (r - .5 + .5 - s[i].A - s[i].G / 2) * MapDefine_1.DETAIL_TILE_SPACE;
            h.SetAnchorOffset(a.ToUeVector2D());
            h.SetCustomMaterialVectorParameter(new UE.FName("UVCorrect"), s[i])
        }
    }
    ShowSubMapByPosition(i, t; e = !1)
    {
        var s;
        1 === this.PUi || 0 === i || (s = this.dil; this.CreateSubMapTile(i, -t, s); this.HUi?.SetUIActive(!0); this.dil = !0, s) || this.IKs(!1, void 0, e)
    }
    HideSubMap()
    {
        this.dil ? (this.vKs.forEach(i =>
        {
            this.TKs(i, !1)
        }); this.IKs(!0, () =>
        {
            this.HUi?.SetUIActive(!1)
        })) : this.HUi?.SetUIActive(!1);
        this.dil = !1
    }
    IKs(i = !1, t; e = !1)
    {
        var s = this.MKs?.GetPlayTween();
        s && (this.yKs(); this.MKs.Stop(); s.from = i ? this.SKs : 0; s.to = i ? 0 : this.SKs; s.duration = e ? 0 : .2, t && (this.vv1 = () =>
        {
            t();
            this.yv1()
        }; i = (0, puerts_1.toManualReleaseDelegate)(this.vv1); this.EKs = s.RegisterOnComplete(i)); this.MKs.Play())
    }
    yv1()
    {
        this.vv1 && ((0, puerts_1.releaseManualReleaseDelegate)(this.vv1); this.vv1 = void 0)
    }
    yKs()
    {
        void 0 !== this.EKs && ((this.MKs?.GetPlayTween()).UnregisterOnComplete(this.EKs); this.EKs = void 0);
        this.yv1()
    }
    TKs(i; t = !0)
    {
        var e, s;
        a = this.MKs?.GetPlayTween();
        a && (s = (e = i.GetOwner().GetComponentByClass(UE.LGUIPlayTweenComponent.StaticClass()))?.GetPlayTween(), e.Stop(); s.duration = a.duration - .25 * a.duration; s.from = t ? 0 : i.GetAlpha(); s.to = t ? i.GetAlpha() : 0, e.Play())
    }
    LKs(i; t = !0)
    {
        var e = i.GetOwner().GetComponentByClass(UE.LGUIPlayTweenComponent.StaticClass());
        s = e?.GetPlayTween();
        e.Stop();
        s.duration = t ? .3 : .15, t ? (s.from = i.GetAlpha(); s.to = 1) : s.to = i.GetAlpha(), e.Play()
    }
    GetMultiMapAreaIdByPosition(i)
    {
        i = this.GetSubMapGroupByPosition(i);
        i = ConfigManager_1.ConfigManager.MapConfig.GetSubMapConfigByGroupId(i);
        if (i && 0 < i.length)
        {
            i = i.find(i => -1 === i.Floor);
            if (i && 0 < i.Area.length) return i.Area[0]
        }
        return 0
    }
    GetWorldMapCenterPosition()
    {
        var i = UE.LGUIBPLibrary.SimulationLineTraceOnCenterScreen(GlobalData_1.GlobalData.World; this.D7s);
        if (i && i.enterComponent) return i = i.GetLocalPointInPlane(), Vector_1.Vector.Create(i)
    }
    GetSubMapGroupByPosition(i)
    {
        var t = this.kUi.GetWidth();
        e = this.kUi.GetHeight();
        s = MapUtil_1.MapUtil.GetTilePositionByUiPosition(i.ToUeVectorOld());
        a = s.X;
        s = s.Y;
        h = (i.X + t / 2) % MapDefine_1.DETAIL_TILE_SPACE;
        _ = (i.Y + e / 2) % MapDefine_1.DETAIL_TILE_SPACE;
        r = this.lPn.get(a + "_" + s);
        if (r)
            for (let t = 0; t < r?.MultiMapRangeList.length; t++)
            {
                var n = r?.MultiMapRangeList[t];
                for (let i = 0; i < n.ArrayInt.length; i += 4)
                {
                    var o = n.ArrayInt[i];
                    M = n.ArrayInt[i + 1];
                    l = n.ArrayInt[i + 2];
                    g = n.ArrayInt[i + 3];
                    if (o <= h && h <= l && M <= _ && _ <= g) return r.MultiMapList[t]
                }
            }
        return 0
    }
    CreateSubMapTile(e, s; a = !1)
    {
        this.vKs = [];
        e = ConfigCommon_1.ConfigCommon.ToList(ConfigManager_1.ConfigManager.MapConfig.GetSubMapConfigByGroupId(e))?.filter(i => ModelManager_1.ModelManager.MapModel.CheckUnlockMultiMapIds(i.Id));
        if (e)
        {
            let t = 0;
            i = 0;
            e.sort((i, t) => i.Floor === s && t.Floor !== s ? 1 : i.Floor !== s && t.Floor === s ? -1 : i.Floor - t.Floor);
            for (const n of e)
            {
                i++;
                for (const o of n.MapTilePath)
                {
                    this.GUi && !this.GUi[t] && (h = LguiUtil_1.LguiUtil.CopyItem(this.jUi; this.HUi); this.GUi.push(h)), t++;
                    var h = o.split("_");
                    _ = Number(h[2]);
                    r = Number(h[3]);
                    const M = this.GUi[t - 1];
                    this.mYS.set(M, o), a && M.SetColor(this.ish);
                    M.SetAnchorOffsetX((_ - .5) * MapDefine_1.DETAIL_TILE_SPACE);
                    M.SetAnchorOffsetY((r - .5) * MapDefine_1.DETAIL_TILE_SPACE);
                    M.SetHierarchyIndex(t);
                    M.SetWidth(MapDefine_1.DETAIL_TILE_SPACE);
                    M.SetHeight(MapDefine_1.DETAIL_TILE_SPACE);
                    _ = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(o);
                    const l = s === n.Floor ? 255 : 20 + 20 * i;
                    ResourceSystem_1.ResourceSystem.LoadAsync(_, UE.Texture; i =>
                    {
                        i ? (M.SetTexture(i); M.SetColor(new UE.Color(l, l, l, 255))) : M.SetColor(this.WUi);
                        M.SetUIActive(!0), a ? this.LKs(M; s === n.Floor) : this.TKs(M, !0);
                        this.vKs.push(M)
                    }, 100, "Ui.MapUi")
                }
            }
            for (let i = t; i < this.GUi.length; i++) this.GUi[i].SetUIActive(!1)
        }
    }
    ConvertUiPositionToMapTilePosition(i)
    {
        return Vector2D_1.Vector2D.Create()
    }
    UpdateCurrentAreaMapGroupId(i)
    {
        if (this.x1g)
        {
            var i = MapUtil_1.MapUtil.GetTilePositionByUiPosition(i.ToUeVectorOld());
            t = i.X;
            e = i.Y;
            for (const s of ConfigManager_1.ConfigManager.RegionalTerminalConfig.GetAllAreaMapGroup())
                if (this._Ui === s.MapId)
                    for (const a of s.BlockBorder)
                        if (t >= a.XMin && t <= a.XMax && e >= a.YMin && e <= a.YMax) return void(ModelManager_1.ModelManager.RegionalTerminalModel.CurrentAreaMapGroupId = s.Id);
            ModelManager_1.ModelManager.RegionalTerminalModel.CurrentAreaMapGroupId = 0
        }
    }
    UpdateOpenArea()
    {
        for (const i of this.qUi) this.uAi(i);
        for (const t of this.GUi) this.nsh(t, void 0)
    }
    HandleFogAreaOpen(e)
    {
        if (this.zUi = []; this.JUi || (this.JUi = (0, puerts_1.toManualReleaseDelegate)(this.nAi)); this.Rbc = e; 2 === this.Ata)
        {
            var i = DataTableUtil_1.DataTableUtil.GetDataTableRow(this.yua, e.toString());
            if (void 0 === i) return void(Log_1.Log.CheckWarn() && Log_1.Log.Warn("Map", 64, "fog data not found", ["fogId", e]));
            var s, a;
            h = i.Mask;
            let t = !1;
            for (let i = 0; i < this.qUi.length; i++) this.qUi[i] && ([a, s] = this.Pbc(i); a = this._Ui + `_${a}_` + s; s = DataTableUtil_1.DataTableUtil.GetDataTableRow(this.Iua, a)) && s.AreaFogIDs && s.AreaFogIDs.Contains(e) && ((a = new FogOpenParams).MapTileIndex = i; this.zUi.push(a); a.ChannelV2 = h, t || (s = this.Mwl(e); a = Vector_1.Vector.Create(s.X, s.Y, s.Z), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.MoveWorldMapToPosition, a); t = !0))
        }
        else
            for (let i = 0; i < this.qUi.length; i++)
            {
                var t;
                _ = this.qUi[i];
                _ = this.mAi(_, e);
                void 0 !== _ && ((t = new FogOpenParams).MapTileIndex = i; t.Channel = _; this.zUi.push(t))
            }
        this.nAi(0)
    }
    mAi(i, t)
    {
        if (i && i.texture)
        {
            i = i.texture.GetName();
            if (i !== MAP_TILE_COMMON)
            {
                i = this.bUi(i);
                i = i.X + "_" + i.Y;
                i = ConfigManager_1.ConfigManager.MapConfig.GetFogBlockConfig(i; this._Ui);
                if (i) return t === i.R ? 0 : t === i.G ? 1 : t === i.B ? 2 : t === i.Alpha ? 3 : void 0
            }
        }
    }
    sAi(i, t, e)
    {
        var s = i.GetColor().ReinterpretAsLinear();
        switch (t)
        {
            case 0:
                s.R = e;
                break;
            case 1:
                s.G = e;
                break;
            case 2:
                s.B = e;
                break;
            case 3:
                s.A = e
        }
        i.SetColor(s.ToFColor(!1))
    }
    Cil(i, t, e)
    {
        if (t < 4)
        {
            var s = i.CustomVectorParameterTMap.Get(FOG_MASK_1);
            a = s || new UE.LinearColor(0, 0, 0, 0);
            switch (t)
            {
                case 0:
                    a.R = e;
                    break;
                case 1:
                    a.G = e;
                    break;
                case 2:
                    a.B = e;
                    break;
                case 3:
                    a.A = e
            }
            i.SetCustomMaterialVectorParameter(FOG_MASK_1, a)
        }
        else
        {
            var s = i.CustomVectorParameterTMap.Get(FOG_MASK_2);
            h = s || new UE.LinearColor(0, 0, 0, 0);
            switch (t)
            {
                case 4:
                    h.R = e;
                    break;
                case 5:
                    h.G = e;
                    break;
                case 6:
                    h.B = e;
                    break;
                case 7:
                    h.A = e
            }
            i.SetCustomMaterialVectorParameter(FOG_MASK_2, h)
        }
    }
    ywl()
    {
        if (2 === this.Ata && this.zUi && 0 !== this.zUi.length && this.qUi)
        {
            let i = void 0;
            for (const h of this.zUi)
            {
                var t, e, s;
                a = h.MapTileIndex;
                void 0 === i && (s = this.h8l.FogUnlockItem; e = UiLayer_1.UiLayer.UiRootItem.GetRenderCanvas(); t = s.GetAnchorOffset(); s = s.GetPositionInViewPort(!0); e = e.GetViewportSize(); i = new UE.Vector2D(s.X / e.X, s.Y / e.Y), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Map", 64, "Fog unlock center screen uv", ["anchorOffset", t], ["screenUv", i]), 0 <= a && a < this.qUi.length && ((s = this.qUi[a]).SetCustomMaterialScalarParameter(FOG_UNLOCK_CENTERX_NAME, i?.X ?? .5); s.SetCustomMaterialScalarParameter(FOG_UNLOCK_CENTERY_NAME, i?.Y ?? .5))
            }
        }
    }
    Mwl(i)
    {
        var t = ConfigManager_1.ConfigManager.WorldMapConfig.GetMapFogConfig(i);
        return void 0 === t ? (MapLogger_1.MapLogger.Error(64, `FogId ${i} not found in config, can not unlock material effect`), new UE.VectorDouble(0, 0, 0)) : (i = t.FogUnlockPosition, new UE.VectorDouble(i[0], i[1], i[2]))
    }
    HandleDelegate()
    {
        var i;
        this.JUi && (this.ywl(); i = ConfigManager_1.ConfigManager.MapConfig.GetMapDissolveTime(); this.ZUi?.IsValid() && (this.ZUi.Kill(); this.ZUi = void 0); this.ZUi = UE.LTweenBPLibrary.FloatTo(GlobalData_1.GlobalData.World; this.JUi, 0, 1, i); this.Rbc = -1)
    }
    UnBindDelegate()
    {
        this.JUi && ((0, puerts_1.releaseManualReleaseDelegate)(this.nAi); this.JUi = void 0);
        this.ZUi?.IsValid() && (this.ZUi.Kill(); this.ZUi = void 0)
    }
    uAi(i, t; e = 0)
    {
        var s;
        i && i.texture && ((s = i.texture.GetName()) === MAP_TILE_COMMON ? i.SetColor(this.WUi) : (s = (s = this.bUi(s)).X + "_" + s.Y; 2 === this.Ata ? (t?.IsValid() && (1 === e ? i.SetCustomMaterialTextureParameter(FOG_TEXTURE_1, t) : i.SetCustomMaterialTextureParameter(FOG_TEXTURE_2, t)); this.ssh(i, s)) : (e = ConfigManager_1.ConfigManager.MapConfig.GetFogBlockConfig(s; this._Ui)) ? (t?.IsValid() && i.SetCustomMaterialTextureParameter(FOG_TEXTURE_NAME, t); s = this.ash(e); i.SetColor(s)) : i.SetColor(this.WUi)))
    }
    nsh(i, t; e = 0)
    {
        var s, a;
        i && i.texture && ((s = i.texture.GetName()) === MAP_TILE_COMMON ? i.SetColor(this.ish) : (s = this.hsh(s); 2 === this.Ata ? (a = this.mYS.get(i)) && this.ipC.has(a) && this.ipC.get(a).some(i =>
        {
            return (ConfigManager_1.ConfigManager.MapConfig.GetMapFogByAreaId(i) ?? []).some(i => this.OpenFogSet?.has(i.Fog))
        }) && i.SetColor(ColorUtils_1.ColorUtils.ColorWhile) : s ? (t?.IsValid() && i.SetCustomMaterialTextureParameter(FOG_TEXTURE_NAME, t); a = this.lsh(s); i.SetColor(a)) : i.SetColor(this.ish)))
    }
    hsh(i)
    {
        i = this.bUi(i);
        i = i.X + "_" + i.Y;
        return ConfigManager_1.ConfigManager.MapConfig.GetFogBlockConfig(i; this._Ui)
    }
    ssh(i, t)
    {
        var t = this._Ui + "_" + t;
        e = this.Rxg(t);
        s = new UE.LinearColor(e[0], e[1], e[2], e[3]);
        a = new UE.LinearColor(e[4], e[5], e[6], e[7]);
        h = DataTableUtil_1.DataTableUtil.GetDataTableRow(this.Iua, t);
        if (this.OpenFogSet && h)
            for (let i = 0; i < h.AreaFogIDs.Num(); i++)
            {
                var _ = h.AreaFogIDs.Get(i);
                if (this.Rbc !== _ && this.OpenFogSet.has(_)) switch (DataTableUtil_1.DataTableUtil.GetDataTableRow(this.yua, _.toString()).Mask)
                {
                    case 0:
                        s.R = 1;
                        break;
                    case 1:
                        s.G = 1;
                        break;
                    case 2:
                        s.B = 1;
                        break;
                    case 3:
                        s.A = 1;
                        break;
                    case 4:
                        a.R = 1;
                        break;
                    case 5:
                        a.G = 1;
                        break;
                    case 6:
                        a.B = 1;
                        break;
                    case 7:
                        a.A = 1
                }
            }
        i.SetCustomMaterialVectorParameter(FOG_MASK_1, s);
        i.SetCustomMaterialVectorParameter(FOG_MASK_2, a)
    }
    Rxg(i)
    {
        const t = DataTableUtil_1.DataTableUtil.GetDataTableRow(this.Iua, i);
        e = [0, 0, 0, 0, 0, 0, 0, 0];
        if (void 0 !== t && void 0 !== this.OpenFogSet && this.OpenFogSet?.forEach(i =>
            {
                this.Rbc !== i && t.AreaFogIDs.Contains(i) && (i = DataTableUtil_1.DataTableUtil.GetDataTableRow(this.yua, i.toString()), e[i.Mask] = 1)
            }), !ConfigManager_1.ConfigManager.WorldMapConfig.IsMapInWorld(this.z3t) && ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetConfig(this.z3t)?.IsFogFullUnlock)
            for (let i = 0; i < e.length; i++) e[i] = 1;
        return e
    }
    ash(i)
    {
        var t = this.OpenFogSet.has(i.R) ? MAX_COLOR : 0;
        e = this.OpenFogSet.has(i.G) ? MAX_COLOR : 0;
        s = this.OpenFogSet.has(i.B) ? MAX_COLOR : 0;
        i = this.OpenFogSet.has(i.Alpha) ? MAX_COLOR : 0;
        return new UE.Color(t, e, s, i)
    }
    lsh(i)
    {
        var t = this.OpenFogSet.has(i.R) ? MAX_COLOR : 0;
        e = this.OpenFogSet.has(i.G) ? MAX_COLOR : 0;
        s = this.OpenFogSet.has(i.B) ? MAX_COLOR : 0;
        i = this.OpenFogSet.has(i.Alpha) ? MAX_COLOR : 0;
        return t === MAX_COLOR || e === MAX_COLOR || s === MAX_COLOR || i === MAX_COLOR ? new UE.Color(MAX_COLOR, MAX_COLOR, MAX_COLOR, MAX_COLOR) : new UE.Color(t, e, s, i)
    }
    InValidTile(i)
    {
        i = MapUtil_1.MapUtil.GetTilePosition(i);
        return i.X >= this.xUi.MinX && i.X <= this.xUi.MaxX && i.Y >= this.xUi.MinY && i.Y <= this.xUi.MaxY
    }
    GetMapSizeOverride()
    {
        return this.iF0
    }
    GetContentCenterOffset()
    {
        return this.rF0
    }
    UpdateDraggableParams(i)
    {
        var t = i.MaxX - i.MinX + 1;
        e = i.MaxY - i.MinY + 1;
        t = (this.iF0 = Vector2D_1.Vector2D.Create(t * MapDefine_1.DETAIL_TILE_REALSIZE, e * MapDefine_1.DETAIL_TILE_REALSIZE), ((i.MaxX + i.MinX) / 2 - .5) * MapDefine_1.DETAIL_TILE_REALSIZE);
        e = ((i.MaxY + i.MinY) / 2 - .5) * MapDefine_1.DETAIL_TILE_REALSIZE;
        this.rF0 = Vector2D_1.Vector2D.Create(-t, -e);
        this.MapOffset.Set(0, 0, 0, 0);
        this.FakeOffset = MapDefine_1.DETAIL_TILE_REALSIZE * FAKE_TILE_COUNT
    }
    ResetDraggableParams()
    {
        this.iF0 = void 0;
        this.rF0 = void 0;
        this.Tfc(this.xUi)
    }
    OnCalTotalTileNum()
    {
        this.xUi = 0 < this.AUi.length ?
        {
            MaxX: Number.MIN_SAFE_INTEGER,
            MinX: Number.MAX_SAFE_INTEGER,
            MaxY: Number.MIN_SAFE_INTEGER,
            MinY: Number.MAX_SAFE_INTEGER
        } :
        {
            MaxX: -1,
            MinX: 1,
            MaxY: -1,
            MinY: 1
        };
        for (const _ of this.AUi)
        {
            var i = this.bUi(_.MapTileName);
            t = i.X;
            i = i.Y;
            this.xUi.MaxX = Math.max(t; this.xUi.MaxX);
            this.xUi.MinX = Math.min(t; this.xUi.MinX);
            this.xUi.MaxY = Math.max(i; this.xUi.MaxY);
            this.xUi.MinY = Math.min(i; this.xUi.MinY)
        }
        var [e, s] = MapTileMgr.S1M(this.xUi.MaxX; this.xUi.MinX), [a, h] = MapTileMgr.S1M(this.xUi.MaxY; this.xUi.MinY);
        e = Math.max(e, s);
        s = Math.max(a, h);
        this.TotalTileSize.Set(2 * e * MapDefine_1.DETAIL_TILE_REALSIZE, 2 * s * MapDefine_1.DETAIL_TILE_REALSIZE)
    }
}
exports.MapTileMgr = MapTileMgr;
//# sourceMappingURL=MapTileMgr.js.map
