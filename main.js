import plugin from '../plugin.json';

class GDScriptMegaPlugin {
  async init($page, cacheFile, cacheFileUrl) {
    console.log('🎮 GDScript MEGA Plugin initialized!');
    await this.initializeUltimateSupport();
  }

  async initializeUltimateSupport() {
    console.log('🚀 Initializing ULTIMATE GDScript support...');
    
    this.registerGDScriptAceMode();
    this.setupFileHandling();
    this.updateSettings();
    this.addAutocompletion();
    this.addSmartSnippets();
    this.addDocumentation();
    this.addCodeFormatter();
    this.addLinter();
    this.addGodotIntegration();
    this.addThemes();
    this.addContextualHotkeys();
    this.addPluginSystem();
    this.addAnalytics();
    this.addUpdateSystem();
    this.addUtilityFunctions();
    
    // ⭐⭐⭐ НОВЫЕ СИСТЕМЫ АВТО-ТАБУЛЯЦИИ ⭐⭐⭐
    this.addAutoIndentation();
    this.addAutoClosing();
    this.addSmartDeletion();
    this.addTabCompletion();
    
    console.log('✅ ULTIMATE GDScript support ready! 🎉');
  }

  // 1. РЕГИСТРАЦИЯ РЕЖИМА ACE
  registerGDScriptAceMode() {
    try {
      if (typeof ace === 'undefined') {
        console.warn('⚠️ Ace editor not available');
        return;
      }

      ace.define("ace/mode/gdscript_highlight_rules", 
      ["require", "exports", "module", "ace/lib/oop", "ace/mode/text_highlight_rules"], 
      function(require, exports, module) {
        "use strict";
        var oop = require("../lib/oop");
        var TextHighlightRules = require("./text_highlight_rules").TextHighlightRules;

        var GDScriptHighlightRules = function() {
          // ПОЛНЫЙ список ключевых слов GDScript
          var keywords = (
            "extends|class_name|func|var|const|signal|enum|static|onready|" +
            "export|tool|remote|master|puppet|remotesync|mastersync|puppetsync|" +
            "void|int|float|String|bool|Array|Dictionary|Vector2|Vector3|Vector2i|Vector3i|" +
            "Rect2|Rect2i|Transform2D|Transform3D|Basis|Plane|Quaternion|AABB|" +
            "Color|NodePath|StringName|RID|Callable|Signal"
          );

          var controlKeywords = (
            "if|elif|else|for|while|match|return|break|continue|pass|" +
            "and|or|not|in|is|as|await|super"
          );

          var builtinConstants = (
            "null|true|false|self|PI|TAU|INF|NAN"
          );

          var builtinFunctions = (
            "_ready|_process|_physics_process|_input|_unhandled_input|" +
            "_draw|_enter_tree|_exit_tree|_notification|_get|_set|_get_property_list|" +
            "print|print_rich|print_debug|push_error|push_warning|assert|" +
            "preload|load|get_node|find_node|instantiate|queue_free|" +
            "get_tree|get_viewport|get_window|add_child|remove_child|" +
            "get_child|get_children|get_parent|is_inside_tree|set_process|" +
            "set_physics_process|set_process_input|set_process_unhandled_input|" +
            "is_action_pressed|is_action_just_pressed|is_action_just_released|" +
            "get_action_strength|get_axis|get_vector|get_mouse_position|warp_mouse"
          );

          this.$rules = {
            "start": [
              {
                token: "comment",
                regex: /#.*$/
              },
              {
                token: "string",
                regex: /"""/,
                next: "qqstring"
              },
              {
                token: "string",
                regex: /'''/,
                next: "qstring"
              },
              {
                token: "string",
                regex: /"(?:[^"\\]|\\.)*"/
              },
              {
                token: "string",
                regex: /'(?:[^'\\]|\\.)*'/
              },
              {
                token: "constant.numeric",
                regex: /\b(?:0x[0-9a-fA-F]+|\d+(?:\.\d+)?)\b/
              },
              {
                token: "keyword",
                regex: "\\b(?:" + keywords + ")\\b"
              },
              {
                token: "keyword.control",
                regex: "\\b(?:" + controlKeywords + ")\\b"
              },
              {
                token: "constant.language",
                regex: "\\b(?:" + builtinConstants + ")\\b"
              },
              {
                token: "support.function",
                regex: "\\b(?:" + builtinFunctions + ")\\b"
              },
              {
                token: "variable.language",
                regex: "\\bself\\b"
              },
              {
                token: "storage.type",
                regex: /->\s*\w+/
              }
            ],
            "qqstring": [
              {
                token: "string",
                regex: /.*?"""/,
                next: "start"
              },
              {
                token: "string",
                regex: /.+/
              }
            ],
            "qstring": [
              {
                token: "string",
                regex: /.*?'''/,
                next: "start"
              },
              {
                token: "string",
                regex: /.+/
              }
            ]
          };
        };

        oop.inherits(GDScriptHighlightRules, TextHighlightRules);
        exports.GDScriptHighlightRules = GDScriptHighlightRules;
      });

      ace.define("ace/mode/gdscript", 
      ["require", "exports", "module", "ace/mode/text", "ace/mode/gdscript_highlight_rules", "ace/lib/oop"], 
      function(require, exports, module) {
        "use strict";
        var oop = require("../lib/oop");
        var TextMode = require("./text").Mode;
        var GDScriptHighlightRules = require("./gdscript_highlight_rules").GDScriptHighlightRules;

        var Mode = function() {
          this.HighlightRules = GDScriptHighlightRules;
          this.$behaviour = this.$defaultBehaviour;
        };
        
        oop.inherits(Mode, TextMode);

        (function() {
          this.lineCommentStart = "#";
          this.$id = "ace/mode/gdscript";
          
          // GDScript-specific configuration
          this.getNextLineIndent = function(state, line, tab) {
            return this.$getIndent(line);
          };
        }).call(Mode.prototype);

        exports.Mode = Mode;
      });

      console.log('✅ GDScript Ace mode registered!');
    } catch (error) {
      console.error('❌ GDScript mode registration failed:', error);
    }
  }

  // 2.1 РЕГИСТРАЦИЯ АССОЦИАЦИЙ ФАЙЛОВ
  registerFileAssociations() {
    if (window.acode && acode.require) {
      try {
        const manager = acode.require('manager');
        if (manager && manager.registerFileAssociations) {
          // Регистрируем .gd файлы для режима gdscript
          manager.registerFileAssociations({
            '.gd': 'gdscript'
          });
          console.log('✅ GDScript file associations registered');
        }
      } catch (error) {
        console.error('File association error:', error);
      }
    }
  }

  // 2.2 РЕГИСТРАЦИЯ ФОРМАТТЕРА
  registerFormatter() {
    if (window.acode && acode.registerFormatter) {
      // Явно регистрируем форматтер для .gd файлов
      acode.registerFormatter('gdscript', ['.gd'], async (code) => {
        return this.formatGDScriptCode(code);
      });
      console.log('✅ GDScript formatter explicitly registered for .gd files');
    }
  }

  // 2.3 ОБРАБОТКА ФАЙЛОВ
  setupFileHandling() {
    this.registerFileAssociations(); // Регистрируем ассоциации
    this.registerFormatter(); // Регистрируем форматтер
    
    if (window.editorManager) {
      editorManager.on("new-file", (file) => {
        if (file.filename.endsWith(".gd")) {
          this.handleNewGDScriptFile(file);
        }
      });
      
      editorManager.on("switch-file", (file) => {
        if (file.filename.endsWith(".gd")) {
          this.handleGDScriptFileSwitch(file);
        }
      });
      
      console.log('✅ File handling setup complete');
    }
  }

  handleNewGDScriptFile(file) {
    setTimeout(() => {
      try {
        file.setMode("ace/mode/gdscript");
        console.log('✅ Auto-set GDScript mode for:', file.filename);
      } catch (error) {
        console.log('❌ Auto-mode setting failed:', error);
      }
    }, 100);
  }

  handleGDScriptFileSwitch(file) {
    if (file.session && file.session.getMode().$id !== "ace/mode/gdscript") {
      try {
        file.setMode("ace/mode/gdscript");
        console.log('✅ Fixed mode for switched file:', file.filename);
      } catch (error) {
        console.log('❌ Mode fix failed:', error);
      }
    }
  }

  updateSettings() {
    try {
      const settings = JSON.parse(localStorage.settings || "{}");
      if (!settings.fileAssociations) {
        settings.fileAssociations = {};
      }
      settings.fileAssociations[".gd"] = "gdscript";
      localStorage.settings = JSON.stringify(settings);
      console.log('✅ GDScript settings updated');
    } catch (error) {
      console.error('❌ Settings update failed:', error);
    }
  }
  
  // 3. АВТОДОПОЛНЕНИЕ - ПОЛНАЯ ВЕРСИЯ
  addAutocompletion() {
    if (typeof ace !== 'undefined') {
      const gdscriptCompleter = {
        getCompletions: (editor, session, pos, prefix, callback) => {
          // ВСЕ классы Godot 4.0
          const godotClasses = [
            // Core
            'Node', 'Object', 'RefCounted', 'Resource', 'ResourceLoader', 'ResourceSaver',
            'Node2D', 'Node3D', 'CanvasItem', 'Control', 'Viewport', 'Window',
            
            // 2D Nodes
            'Sprite2D', 'AnimatedSprite2D', 'TextureRect', 'NinePatchRect', 'Polygon2D',
            'Line2D', 'MeshInstance2D', 'MultiMeshInstance2D', 'CPUParticles2D', 'GPUParticles2D',
            'Marker2D', 'Node2D', 'CanvasGroup', 'CanvasModulate', 'ParallaxBackground', 'ParallaxLayer',
            'Tween', 'Timer', 'RemoteTransform2D', 'AudioStreamPlayer2D',
            
            // 2D Physics
            'Area2D', 'StaticBody2D', 'RigidBody2D', 'CharacterBody2D', 'AnimatableBody2D',
            'CollisionShape2D', 'CollisionPolygon2D', 'RayCast2D', 'Area2D', 'Joint2D',
            'PinJoint2D', 'GrooveJoint2D', 'DampedSpringJoint2D',
            
            // 2D Navigation
            'NavigationAgent2D', 'NavigationObstacle2D', 'NavigationRegion2D', 'NavigationLink2D',
            
            // 3D Nodes
            'Node3D', 'Sprite3D', 'MeshInstance3D', 'MultiMeshInstance3D', 'CSGBox3D',
            'CSGCylinder3D', 'CSGSphere3D', 'CSGTorus3D', 'CSGPolygon3D', 'CSGCombiner3D',
            'CPUParticles3D', 'GPUParticles3D', 'GPUParticlesAttractor3D', 'GPUParticlesCollider3D',
            'Marker3D', 'AudioStreamPlayer3D', 'FogVolume', 'VisualInstance3D',
            
            // 3D Physics
            'Area3D', 'StaticBody3D', 'RigidBody3D', 'CharacterBody3D', 'AnimatableBody3D',
            'CollisionShape3D', 'CollisionPolygon3D', 'RayCast3D', 'ShapeCast3D',
            'SpringArm3D', 'VehicleWheel3D', 'VehicleBody3D',
            
            // 3D Navigation
            'NavigationAgent3D', 'NavigationObstacle3D', 'NavigationRegion3D', 'NavigationLink3D',
            
            // Cameras
            'Camera2D', 'Camera3D',
            
            // Lights
            'Light2D', 'DirectionalLight2D', 'PointLight2D', 'SpotLight2D',
            'Light3D', 'DirectionalLight3D', 'OmniLight3D', 'SpotLight3D',
            'LightmapGI', 'LightmapProbe', 'ReflectionProbe', 'VoxelGI',
            
            // UI Controls
            'Control', 'CanvasLayer', 'Container', 'MarginContainer', 'CenterContainer',
            'VBoxContainer', 'HBoxContainer', 'GridContainer', 'ScrollContainer',
            'Panel', 'PanelContainer', 'TabContainer', 'SplitContainer', 'SubViewportContainer',
            'TextureRect', 'ColorRect', 'NinePatchRect', 'TextureProgressBar',
            'Button', 'LinkButton', 'TextureButton', 'CheckBox', 'CheckButton',
            'OptionButton', 'MenuButton', 'ColorPickerButton', 'ColorPicker',
            'Label', 'LineEdit', 'TextEdit', 'TextEdit', 'RichTextLabel',
            'ProgressBar', 'Slider', 'HSlider', 'VSlider', 'SpinBox', 'ScrollBar',
            'HScrollBar', 'VScrollBar', 'ItemList', 'Tree', 'OptionButton',
            'PopupMenu', 'PopupPanel', 'Window', 'AcceptDialog', 'ConfirmationDialog',
            'FileDialog', 'ColorPickerDialog',
            
            // Animation
            'AnimationPlayer', 'AnimationTree', 'AnimationNode', 'AnimationNodeStateMachine',
            'AnimationNodeBlendSpace1D', 'AnimationNodeBlendSpace2D', 'AnimationNodeBlendTree',
            'AnimationNodeOutput', 'AnimationNodeTimeSeek', 'AnimationNodeTimeScale',
            'AnimationNodeTransition', 'Tween', 'TweenManager',
            
            // Audio
            'AudioStreamPlayer', 'AudioStreamPlayer2D', 'AudioStreamPlayer3D',
            'AudioStreamGenerator', 'AudioStreamGeneratorPlayback',
            'AudioStreamMicrophone', 'AudioStreamPlayback', 'AudioStreamPlaybackResampled',
            'AudioEffect', 'AudioEffectRecord', 'AudioBusLayout',
            
            // Rendering
            'SubViewport', 'World2D', 'World3D', 'Environment', 'CameraAttributes',
            'Mesh', 'ArrayMesh', 'PrimitiveMesh', 'PlaneMesh', 'BoxMesh', 'CapsuleMesh',
            'CylinderMesh', 'SphereMesh', 'PointMesh', 'TextMesh', 'Material',
            'ShaderMaterial', 'StandardMaterial3D', 'BaseMaterial3D', 'ORMMaterial3D',
            'CanvasItemMaterial', 'ParticlesMaterial', 'ProceduralSkyMaterial',
            
            // Tilemaps
            'TileMap', 'TileSet', 'TileMapLayer', 'TileData', 'TiledWall2D',
            
            // System
            'OS', 'Engine', 'Time', 'Input', 'InputMap', 'ProjectSettings', 'Performance',
            'ClassDB', 'EngineDebugger', 'IP', 'TCPServer', 'TCP_Server', 'PacketPeerUDP',
            'StreamPeerTCP', 'WebSocketPeer', 'WebSocketClient', 'WebSocketServer',
            
            // Math Types
            'AABB', 'Basis', 'Plane', 'Quaternion', 'Rect2', 'Rect2i', 'Transform2D',
            'Transform3D', 'Vector2', 'Vector2i', 'Vector3', 'Vector3i', 'Vector4', 'Vector4i',
            'Projection', 'Color',
            
            // Resources
            'Image', 'ImageTexture', 'CompressedTexture2D', 'CompressedTexture3D',
            'CubeMap', 'Curve', 'Curve2D', 'Curve3D', 'Font', 'FontFile', 'DynamicFont',
            'Gradient', 'GradientTexture1D', 'GradientTexture2D', 'Noise', 'NoiseTexture2D',
            'PackedDataContainer', 'PackedScene', 'Script', 'GDScript', 'CSharpScript',
            'Shader', 'StyleBox', 'StyleBoxFlat', 'StyleBoxLine', 'StyleBoxTexture',
            'Theme', 'Translation', 'PHashTranslation'
          ];

          // ВСЕ встроенные функции Godot
          const godotFunctions = [
            // Core functions
            'print', 'print_rich', 'print_debug', 'push_error', 'push_warning',
            'assert', 'assert_string', 'weakref', 'is_instance_of', 'is_instance_valid',
            'type_exists', 'get_stack', 'get_caller', 'get_method',
            
            // Type conversion
            'str', 'char', 'int', 'float', 'bool', 'typeof', 'type_convert',
            'bytes_to_var', 'var_to_bytes', 'bytes_to_var_with_objects', 'var_to_bytes_with_objects',
            'hash', 'instance_from_id',
            
            // Math functions
            'abs', 'acos', 'acosh', 'asin', 'asinh', 'atan', 'atan2', 'atanh',
            'ceil', 'clamp', 'cos', 'cosh', 'cube', 'db_to_linear', 'decimals',
            'deg_to_rad', 'ease', 'exp', 'floor', 'fmod', 'fposmod', 'inverse_lerp',
            'is_equal_approx', 'is_inf', 'is_nan', 'is_zero_approx', 'lerp',
            'lerp_angle', 'linear_to_db', 'log', 'max', 'min', 'move_toward',
            'nearest_po2', 'pingpong', 'pow', 'rad_to_deg', 'remap', 'round',
            'sign', 'signf', 'sin', 'sinh', 'smoothstep', 'snapped', 'sqrt',
            'stepify', 'tan', 'tanh', 'wrap', 'wrapf', 'wrapi',
            
            // Random functions
            'randf', 'randi', 'randf_range', 'randi_range', 'randomize', 'seed',
            'rand_from_seed',
            
            // Array functions
            'append', 'assign', 'back', 'bsearch', 'bsearch_custom', 'clear',
            'count', 'duplicate', 'erase', 'fill', 'find', 'front', 'has',
            'insert', 'is_empty', 'max', 'min', 'pop_at', 'pop_back', 'pop_front',
            'push_back', 'push_front', 'remove_at', 'resize', 'reverse', 'rfind',
            'shuffle', 'size', 'slice', 'sort', 'sort_custom',
            
            // String functions
            'begins_with', 'bigrams', 'bin_to_int', 'c_escape', 'c_unescape',
            'capitalize', 'casecmp_to', 'contains', 'count', 'countn',
            'dedent', 'ends_with', 'find', 'findn', 'format', 'get_base_dir',
            'get_basename', 'get_extension', 'get_file', 'get_slice',
            'get_slice_count', 'get_slicec', 'hash', 'hex_to_int', 'humanize_size',
            'indent', 'insert', 'is_absolute_path', 'is_empty', 'is_relative_path',
            'is_subsequence_of', 'is_subsequence_ofn', 'is_valid_float',
            'is_valid_hex_number', 'is_valid_html_color', 'is_valid_identifier',
            'is_valid_int', 'is_valid_ip_address', 'is_valid_filename',
            'json_escape', 'left', 'length', 'lpad', 'lstrip', 'match', 'matchn',
            'md5_buffer', 'md5_text', 'naturalcasecmp_to', 'naturalnocasecmp_to',
            'nocasecmp_to', 'num', 'num_int64', 'num_uint64', 'pad_decimals',
            'pad_zeros', 'path_join', 'percent_decode', 'percent_encode',
            'repeat', 'replace', 'replacen', 'rfind', 'rfindn', 'right',
            'rpad', 'rstrip', 'sha1_buffer', 'sha1_text', 'sha256_buffer',
            'sha256_text', 'similarity', 'simplify_path', 'split', 'split_floats',
            'strip_edges', 'strip_escapes', 'substr', 'to_ascii_buffer',
            'to_float', 'to_int', 'to_lower', 'to_upper', 'to_utf16_buffer',
            'to_utf32_buffer', 'to_utf8_buffer', 'to_wchar_buffer', 'trim_prefix',
            'trim_suffix', 'unicode_at', 'uri_decode', 'uri_encode',
            'validate_node_name', 'word_wrap', 'xml_escape', 'xml_unescape',
            
            // Vector functions
            'Vector2', 'Vector2i', 'Vector3', 'Vector3i', 'Vector4', 'Vector4i',
            'dot', 'cross', 'length', 'length_squared', 'normalized', 'distance_to',
            'distance_squared_to', 'angle_to', 'angle_to_point', 'direction_to',
            'lerp', 'slerp', 'cubic_interpolate', 'bezier_interpolate',
            'move_toward', 'rotated', 'orthogonal', 'posmod', 'posmodv',
            'project', 'bounce', 'reflect', 'slide', 'clamp', 'snapped',
            
            // Node functions
            'add_child', 'remove_child', 'get_child', 'get_children',
            'get_node', 'get_node_or_null', 'find_child', 'find_children',
            'get_parent', 'get_tree', 'get_viewport', 'get_window',
            'set_process', 'set_physics_process', 'set_process_input',
            'set_process_unhandled_input', 'set_process_unhandled_key_input',
            'queue_free', 'request_ready', 'is_inside_tree', 'is_ancestor_of',
            'replace_by', 'duplicate', 'set_owner', 'get_owner',
            'set_multiplayer_authority', 'get_multiplayer_authority',
            'is_multiplayer_authority', 'rpc', 'rpc_id', 'rset', 'rset_id',
            
            // Input functions
            'Input', 'is_action_pressed', 'is_action_just_pressed',
            'is_action_just_released', 'get_action_strength', 'get_action_raw_strength',
            'get_axis', 'get_vector', 'get_accelerometer', 'get_gravity',
            'get_gyroscope', 'get_magnetometer', 'get_mouse_position',
            'get_last_mouse_velocity', 'set_mouse_mode', 'get_mouse_mode',
            'warp_mouse', 'parse_input_event', 'set_default_cursor_shape',
            'get_current_cursor_shape', 'set_custom_mouse_cursor',
            'get_connected_joypads', 'get_joy_name', 'get_joy_guid',
            'is_joy_known', 'get_joy_axis', 'get_joy_vibration_strength',
            'get_joy_vibration_duration', 'start_joy_vibration', 'stop_joy_vibration',
            'vibrate_handheld', 'get_graphics_driver_name',
            
            // Scene functions
            'instantiate', 'change_scene_to_file', 'change_scene_to_packed',
            'reload_current_scene', 'get_current_scene',
            
            // Resource functions
            'load', 'preload', 'save', 'save_compressed', 'get_as_text',
            'take_over_path', 'get_recognized_extensions', 'get_resource_uid',
            'get_resource_type', 'set_resource_name', 'get_resource_name',
            
            // File system functions
            'FileAccess', 'open', 'open_compressed', 'open_encrypted',
            'open_encrypted_with_pass', 'get_open_error', 'file_exists',
            'dir_exists', 'get_modified_time', 'get_full_path', 'get_as_text',
            'get_buffer', 'get_8', 'get_16', 'get_32', 'get_64', 'get_float',
            'get_double', 'get_real', 'get_line', 'get_csv_line', 'get_as_text',
            'get_length', 'get_position', 'seek', 'seek_end', 'is_eof',
            'get_error', 'flush', 'close', 'get_path_absolute', 'get_path',
            
            // OS functions
            'OS', 'get_name', 'get_version', 'get_cmdline_args',
            'get_video_driver_name', 'get_processor_count', 'get_system_time_secs',
            'get_system_time_msecs', 'get_ticks_msec', 'get_ticks_usec',
            'get_locale', 'get_model_name', 'get_unique_id', 'get_keycode_string',
            'is_debug_build', 'is_stdout_verbose', 'has_feature', 'is_userfs_persistent',
            'is_window_focused', 'request_attention', 'set_low_processor_usage_mode',
            'is_in_low_processor_usage_mode', 'set_use_file_access_save_and_swap',
            'alert', 'crash', 'set_thread_name', 'get_thread_caller_id',
            'get_main_thread_id', 'has_environment', 'get_environment',
            'set_environment', 'execute', 'create_process', 'create_instance',
            'kill', 'shell_open', 'shell_show_in_file_manager', 'is_process_running',
            'get_process_id', 'get_cmdline_args', 'set_restart_on_exit',
            'is_restart_on_exit_set', 'delay_msec', 'delay_usec', 'get_static_memory_usage',
            'get_static_memory_peak_usage', 'get_dynamic_memory_usage',
            'move_to_trash', 'get_user_data_dir', 'get_system_dir',
            'get_config_dir', 'get_data_dir', 'get_cache_dir', 'get_unique_id',
            'get_power_state', 'get_power_seconds_left', 'get_power_percent_left',
            'set_screen_orientation', 'get_screen_orientation', 'set_window_title',
            'set_window_mouse_passthrough', 'get_window_safe_area', 'get_window_size',
            'set_window_size', 'get_window_position', 'set_window_position',
            'is_window_maximize_allowed', 'set_window_maximized', 'is_window_maximized',
            'set_window_minimized', 'is_window_minimized', 'set_window_fullscreen',
            'is_window_fullscreen', 'set_window_resizable', 'is_window_resizable',
            'set_window_borderless', 'is_window_borderless', 'set_window_always_on_top',
            'is_window_always_on_top', 'request_permission', 'request_permissions',
            'get_granted_permissions', 'can_draw', 'get_scancode_string',
            'find_scancode_from_string', 'is_scancode_unicode', 'get_latin_keyboard_variant',
            
            // Geometry functions
            'Geometry2D', 'Geometry3D', 'clip_polygon', 'clip_polyline',
            'intersect_polygons', 'intersect_polyline_with_polygon',
            'merge_polygons', 'offset_polygon', 'point_is_inside_triangle',
            'triangulate_polygon', 'make_atlas', 'get_closest_points_between_segments',
            'get_closest_point_to_segment', 'get_closest_point_to_segment_uncapped',
            'get_uv84_normal', 'ray_intersects_triangle', 'segment_intersects_segment',
            'segment_intersects_circle', 'get_closest_point_to_segment_2d',
            'get_closest_point_to_segment_uncapped_2d', 'get_closest_points_between_segments_2d',
            'segment_intersects_segment_2d', 'segment_intersects_circle_2d',
            'is_point_in_circle', 'is_point_in_polygon', 'is_polygon_clockwise',
            'line_intersects_line_2d', 'make_tangents', 'offset_polyline_2d',
            'point_is_inside_triangle_2d', 'triangulate_delaunay_2d',
            'triangulate_polygon_2d'
          ];

          // Ключевые слова GDScript
          const gdscriptKeywords = [
            'extends', 'class_name', 'func', 'var', 'const', 'signal', 'enum',
            'static', 'onready', 'export', 'tool', 'remote', 'master', 'puppet',
            'remotesync', 'mastersync', 'puppetsync', 'void', 'int', 'float',
            'String', 'bool', 'Array', 'Dictionary', 'Vector2', 'Vector3', 'Vector2i', 'Vector3i',
            'Vector4', 'Vector4i', 'Rect2', 'Rect2i', 'Transform2D', 'Transform3D',
            'Basis', 'Plane', 'Quaternion', 'AABB', 'Color', 'NodePath', 'StringName',
            'RID', 'Callable', 'Signal', 'if', 'elif', 'else', 'for', 'while',
            'match', 'return', 'break', 'continue', 'pass', 'and', 'or', 'not',
            'in', 'is', 'as', 'await', 'super', 'self', 'null', 'true', 'false'
          ];

          const completions = [
            // Классы Godot
            ...godotClasses.map(cls => ({
              name: cls, value: cls, score: 100, meta: 'class'
            })),
            
            // Функции Godot
            ...godotFunctions.map(func => ({
              name: func, value: func + '(', score: 90, meta: 'function'
            })),
            
            // Ключевые слова GDScript
            ...gdscriptKeywords.map(keyword => ({
              name: keyword, value: keyword + ' ', score: 80, meta: 'keyword'
            })),
            
            // Специальные сниппеты
            { name: 'main_loop', value: 'func _ready():\n\tpass\n\nfunc _process(delta):\n\tpass', score: 200, meta: 'snippet' },
            { name: 'physics_loop', value: 'func _physics_process(delta):\n\tpass', score: 190, meta: 'snippet' },
            { name: 'input_handler', value: 'func _input(event):\n\tpass', score: 190, meta: 'snippet' },
            { name: 'class_template', value: 'class_name ${1:ClassName}\n\nextends ${2:Node}\n\nfunc _ready():\n\t${3:pass}', score: 180, meta: 'snippet' },
            { name: 'singleton', value: 'class_name ${1:Global}\n\nextends Node\n\nstatic var instance: ${1:Global}\n\nfunc _ready():\n\tinstance = self\n\t${2:pass}', score: 180, meta: 'snippet' }
          ];
          
          callback(null, completions.filter(comp => 
            comp.name.toLowerCase().includes(prefix.toLowerCase())
          ));
        }
      };
      
      ace.require("ace/ext/language_tools").addCompleter(gdscriptCompleter);
      console.log('✅ MEGA Autocompletion added!');
    }
  }

  // 4. УМНЫЕ СНИППЕТЫ - ПОЛНАЯ ВЕРСИЯ
  addSmartSnippets() {
    const snippets = [
      // Классы и структуры
      {
        name: 'New Class',
        content: 'class_name ${1:ClassName}\n\nextends ${2:Node}\n\nfunc _ready():\n\t${3:pass}'
      },
      {
        name: 'Singleton (Autoload)',
        content: 'class_name ${1:Global}\n\nextends Node\n\nstatic var instance: ${1:Global}\n\nfunc _ready():\n\tinstance = self\n\t${2:pass}'
      },
      {
        name: 'Resource Class',
        content: 'class_name ${1:MyResource}\n\nextends Resource\n\n@export var ${2:data}: ${3:String}\n\nfunc _init():\n\t${4:pass}'
      },
      {
        name: 'Node2D Class',
        content: 'class_name ${1:Entity2D}\n\nextends Node2D\n\n@export var speed: float = 100.0\n\nfunc _ready():\n\t${2:pass}\n\nfunc _process(delta):\n\t${3:pass}'
      },
      {
        name: 'Node3D Class',
        content: 'class_name ${1:Entity3D}\n\nextends Node3D\n\n@export var move_speed: float = 5.0\n@export var rotation_speed: float = 2.0\n\nfunc _ready():\n\t${2:pass}\n\nfunc _process(delta):\n\t${3:pass}'
      },
      {
        name: 'Control/UI Class',
        content: 'class_name ${1:UIControl}\n\nextends Control\n\n@onready var ${2:button} = $Button\n\nfunc _ready():\n\t${3:button.pressed.connect(_on_button_pressed)}\n\nfunc _on_button_pressed():\n\t${4:pass}'
      },
      
      // Функции
      {
        name: 'Function with Type',
        content: 'func ${1:function_name}(${2:parameter}: ${3:type}) -> ${4:void}:\n\t${5:pass}'
      },
      {
        name: 'Async Function',
        content: 'func ${1:function_name}() -> void:\n\t${2:await some_async_function()}\n\t${3:pass}'
      },
      {
        name: 'Static Function',
        content: 'static func ${1:function_name}(${2:parameter}) -> ${3:void}:\n\t${4:pass}'
      },
      {
        name: 'Virtual Function',
        content: 'func _${1:ready}() -> void:\n\t${2:pass}'
      },
      {
        name: 'Getter Function',
        content: 'func get_${1:property}() -> ${2:type}:\n\treturn ${3:value}'
      },
      {
        name: 'Setter Function',
        content: 'func set_${1:property}(value: ${2:type}) -> void:\n\t${3:pass}'
      },
      
      // Контрольные структуры
      {
        name: 'If-Elif-Else',
        content: 'if ${1:condition}:\n\t${2:pass}\nelif ${3:condition}:\n\t${4:pass}\nelse:\n\t${5:pass}'
      },
      {
        name: 'For Loop Array',
        content: 'for ${1:item} in ${2:array}:\n\t${3:print(item)}'
      },
      {
        name: 'For Loop Range',
        content: 'for i in range(${1:0}, ${2:10}):\n\t${3:print(i)}'
      },
      {
        name: 'For Loop Dictionary',
        content: 'for key in ${1:dictionary}:\n\tvar value = ${1:dictionary}[key]\n\t${2:print(key, value)}'
      },
      {
        name: 'While Loop',
        content: 'while ${1:condition}:\n\t${2:pass}'
      },
      {
        name: 'Match Statement',
        content: 'match ${1:value}:\n\t${2:pattern}:\n\t\t${3:pass}'
      },
      {
        name: 'Match with Patterns',
        content: 'match ${1:value}:\n\t${2:1}:\n\t\t${3:pass}\n\t${4:2}:\n\t\t${5:pass}\n\t_:\n\t\t${6:pass}'
      },
      
      // Сигналы и события
      {
        name: 'Signal Declaration',
        content: 'signal ${1:signal_name}'
      },
      {
        name: 'Signal with Parameters',
        content: 'signal ${1:signal_name}(${2:parameter}: ${3:type})'
      },
      {
        name: 'Signal Connect',
        content: '${1:node}.${2:signal}.connect(${3:_on_signal})'
      },
      {
        name: 'Signal Connect Lambda',
        content: '${1:node}.${2:signal}.connect(func(): ${3:pass})'
      },
      {
        name: 'Signal Emit',
        content: '${1:signal_name}.emit(${2:data})'
      },
      {
        name: 'Signal Disconnect',
        content: '${1:node}.${2:signal}.disconnect(${3:_on_signal})'
      },
      
      // Переменные и свойства
      {
        name: 'Export Variable',
        content: '@export var ${1:variable_name}: ${2:type} = ${3:default_value}'
      },
      {
        name: 'Export Range',
        content: '@export_range(${1:0}, ${2:100}) var ${3:variable_name}: ${4:int} = ${5:50}'
      },
      {
        name: 'Export Enum',
        content: '@export_enum("${1:Option1}", "${2:Option2}", "${3:Option3}") var ${4:variable_name}: ${5:String}'
      },
      {
        name: 'Export File',
        content: '@export_file("*.txt") var ${1:file_path}: ${2:String}'
      },
      {
        name: 'Export Dir',
        content: '@export_dir var ${1:directory_path}: ${2:String}'
      },
      {
        name: 'Export Group',
        content: '@export_group("${1:Group Name}")'
      },
      {
        name: 'Export Category',
        content: '@export_category("${1:Category Name}")'
      },
      {
        name: 'Export Subgroup',
        content: '@export_subgroup("${1:Subgroup Name}")'
      },
      {
        name: 'Onready Variable',
        content: '@onready var ${1:variable} = ${2:get_node("${3:NodePath}")}'
      },
      {
        name: 'Get Node',
        content: '@onready var ${1:node} = $${2:NodePath}'
      },
      {
        name: 'Get Node Short',
        content: '@onready var ${1:node} = $${1:NodeName}'
      },
      {
        name: 'Const Declaration',
        content: 'const ${1:CONSTANT_NAME} = ${2:value}'
      },
      {
        name: 'Const with Type',
        content: 'const ${1:CONSTANT_NAME}: ${2:type} = ${3:value}'
      },
      
      // Godot-specific сниппеты
      {
        name: 'Main Game Loop',
        content: 'func _ready():\n\t${1:pass}\n\nfunc _process(delta):\n\t${2:pass}\n\nfunc _physics_process(delta):\n\t${3:pass}'
      },
      {
        name: 'Input Handling',
        content: 'func _input(event):\n\tif event is InputEventKey:\n\t\tif event.pressed and event.keycode == KEY_${1:SPACE}:\n\t\t\t${2:pass}'
      },
      {
        name: 'Mouse Input',
        content: 'func _input(event):\n\tif event is InputEventMouseButton:\n\t\tif event.pressed and event.button_index == MOUSE_BUTTON_${1:LEFT}:\n\t\t\t${2:pass}'
      },
      {
        name: 'Area2D Detection',
        content: 'func _on_area_entered(area):\n\t${1:pass}\n\nfunc _on_area_exited(area):\n\t${2:pass}\n\nfunc _on_body_entered(body):\n\t${3:pass}\n\nfunc _on_body_exited(body):\n\t${4:pass}'
      },
      {
        name: 'Area3D Detection',
        content: 'func _on_area_entered(area):\n\t${1:pass}\n\nfunc _on_area_exited(area):\n\t${2:pass}\n\nfunc _on_body_entered(body):\n\t${3:pass}\n\nfunc _on_body_exited(body):\n\t${4:pass}'
      },
      {
        name: 'Animation Player',
        content: '$AnimationPlayer.play("${1:animation_name}")'
      },
      {
        name: 'Animation Reverse',
        content: '$AnimationPlayer.play_backwards("${1:animation_name}")'
      },
      {
        name: 'Animation Queue',
        content: '$AnimationPlayer.queue("${1:animation_name}")'
      },
      {
        name: 'Tween Animation',
        content: 'var tween = create_tween()\ntween.tween_property(${1:node}, "${2:property}", ${3:value}, ${4:duration})'
      },
      {
        name: 'Tween Chain',
        content: 'var tween = create_tween()\ntween.tween_property(${1:node}, "${2:property}", ${3:value}, ${4:duration})\\n\\t.tween_property(${5:node}, "${6:property}", ${7:value}, ${8:duration})'
      },
      {
        name: 'Tween Parallel',
        content: 'var tween = create_tween()\ntween.parallel().tween_property(${1:node}, "${2:property}", ${3:value}, ${4:duration})\\n\\t.tween_property(${5:node}, "${6:property}", ${7:value}, ${8:duration})'
      },
      {
        name: 'Timer Setup',
        content: 'var timer = Timer.new()\ntimer.timeout.connect(${1:callback})\ntimer.wait_time = ${2:1.0}\nadd_child(timer)\ntimer.start()'
      },
      {
        name: 'One Shot Timer',
        content: 'var timer = Timer.new()\ntimer.one_shot = true\ntimer.timeout.connect(${1:callback})\ntimer.wait_time = ${2:1.0}\nadd_child(timer)\ntimer.start()'
      },
      {
        name: 'Scene Change',
        content: 'get_tree().change_scene_to_file("${1:res://scene.tscn}")'
      },
      {
        name: 'Scene Change Packed',
        content: 'get_tree().change_scene_to_packed(${1:packed_scene})'
      },
      {
        name: 'Instance Scene',
        content: 'var scene = preload("${1:res://scene.tscn}")\nvar instance = scene.instantiate()\nadd_child(instance)'
      },
      
      // UI элементы
      {
        name: 'Button Press',
        content: 'func _on_button_pressed():\n\t${1:pass}'
      },
      {
        name: 'Button Toggled',
        content: 'func _on_button_toggled(button_pressed):\n\t${1:pass}'
      },
      {
        name: 'Label Update',
        content: '$Label.text = "${1:text}"'
      },
      {
        name: 'LineEdit Text',
        content: 'func _on_line_edit_text_changed(new_text):\n\t${1:pass}'
      },
      {
        name: 'LineEdit Submit',
        content: 'func _on_line_edit_text_submitted(new_text):\n\t${1:pass}'
      },
      {
        name: 'Slider Changed',
        content: 'func _on_slider_value_changed(value):\n\t${1:pass}'
      },
      {
        name: 'CheckBox Toggled',
        content: 'func _on_check_box_toggled(button_pressed):\n\t${1:pass}'
      },
      {
        name: 'OptionButton Selected',
        content: 'func _on_option_button_item_selected(index):\n\t${1:pass}'
      },
      
      // 2D специфичные
      {
        name: 'Move 2D Character',
        content: 'func _physics_process(delta):\n\tvar input = Input.get_vector("${1:ui_left}", "${2:ui_right}", "${3:ui_up}", "${4:ui_down}")\n\tvelocity = input * ${5:speed}\n\tmove_and_slide()'
      },
      {
        name: 'Rotate Towards Mouse',
        content: 'func _process(delta):\n\tvar mouse_pos = get_global_mouse_position()\n\tlook_at(mouse_pos)'
      },
      {
        name: '2D Movement with Rotation',
        content: 'func _physics_process(delta):\n\tvar input = Input.get_vector("${1:ui_left}", "${2:ui_right}", "${3:ui_up}", "${4:ui_down}")\n\tif input.length() > 0:\n\t\trotation = input.angle()\n\t\tvelocity = input * ${5:speed}\n\telse:\n\t\tvelocity = Vector2.ZERO\n\tmove_and_slide()'
      },
      {
        name: 'RayCast2D Check',
        content: 'if $RayCast2D.is_colliding():\n\tvar collider = $RayCast2D.get_collider()\n\t${1:pass}'
      },
      
      // 3D специфичные
      {
        name: 'Move 3D Character',
        content: 'func _physics_process(delta):\n\tvar input = Vector3.ZERO\n\tinput.x = Input.get_axis("${1:ui_left}", "${2:ui_right}")\n\tinput.z = Input.get_axis("${3:ui_up}", "${4:ui_down}")\n\tvelocity = input * ${5:speed}\n\tmove_and_slide()'
      },
      {
        name: '3D First Person Camera',
        content: 'func _input(event):\n\tif event is InputEventMouseMotion:\n\t\trotate_y(-event.relative.x * ${1:0.001})\n\t\t$Camera3D.rotate_x(-event.relative.y * ${1:0.001})\n\t\t$Camera3D.rotation.x = clamp($Camera3D.rotation.x, ${2:-1.5}, ${3:1.5})'
      },
      {
        name: 'RayCast3D Check',
        content: 'if $RayCast3D.is_colliding():\n\tvar collider = $RayCast3D.get_collider()\n\t${1:pass}'
      },
      {
        name: 'Camera3D Look At',
        content: '$Camera3D.look_at(${1:target_position})'
      },
      {
        name: '3D Rotation',
        content: 'rotate_y(${1:angle})'
      },
      
      // Физика
      {
        name: 'Apply Force 2D',
        content: 'apply_central_force(${1:Vector2.RIGHT} * ${2:force})'
      },
      {
        name: 'Apply Impulse 2D',
        content: 'apply_central_impulse(${1:Vector2.RIGHT} * ${2:force})'
      },
      {
        name: 'Apply Force 3D',
        content: 'apply_central_force(${1:Vector3.FORWARD} * ${2:force})'
      },
      {
        name: 'Apply Impulse 3D',
        content: 'apply_central_impulse(${1:Vector3.FORWARD} * ${2:force})'
      },
      
      // Аудио
      {
        name: 'Play Sound 2D',
        content: '$AudioStreamPlayer2D.play()'
      },
      {
        name: 'Play Sound 3D',
        content: '$AudioStreamPlayer3D.play()'
      },
      {
        name: 'Stop Sound',
        content: '$AudioStreamPlayer.stop()'
      },
      
      // Сетевые функции
      {
        name: 'RPC Function',
        content: '@rpc("any_peer", "call_local", "reliable")\nfunc ${1:function_name}(${2:parameters}):\n\t${3:pass}'
      },
      {
        name: 'RPC Call',
        content: 'rpc("${1:function_name}", ${2:parameters})'
      },
      {
        name: 'RPC ID Call',
        content: 'rpc_id(${1:peer_id}, "${2:function_name}", ${3:parameters})'
      },
      
      // Утилиты
      {
        name: 'Print Debug',
        content: 'print_debug("${1:message}")'
      },
      {
        name: 'Assert',
        content: 'assert(${1:condition}, "${2:message}")'
      },
      {
        name: 'Calculate Distance',
        content: 'var distance = position.distance_to(${1:target_position})'
      },
      {
        name: 'Lerp Value',
        content: 'var result = lerp(${1:start}, ${2:end}, ${3:weight})'
      },
      {
        name: 'Clamp Value',
        content: 'var result = clamp(${1:value}, ${2:min}, ${3:max})'
      },
      {
        name: 'Random Range',
        content: 'var random_value = randf_range(${1:0.0}, ${2:1.0})'
      },
      {
        name: 'Random Integer',
        content: 'var random_int = randi_range(${1:0}, ${2:100})'
      }
    ];
    
    localStorage.setItem('gdscript_snippets', JSON.stringify(snippets));
    console.log('✅ SMART Snippets added!');
  }

  // 5. ДОКУМЕНТАЦИЯ - ПОЛНАЯ ВЕРСИЯ
  addDocumentation() {
    const documentation = {
      // Ключевые слова GDScript
      'extends': 'Inherits from a class\nExample: extends Node',
      'class_name': 'Defines a global class name\nExample: class_name Player',
      'func': 'Defines a function\nExample: func my_function():',
      'var': 'Declares a variable\nExample: var health = 100',
      'const': 'Declares a constant\nExample: const MAX_HEALTH = 100',
      'signal': 'Declares a signal\nExample: signal health_changed',
      'enum': 'Declares an enumeration\nExample: enum State {IDLE, WALKING, RUNNING}',
      'static': 'Defines a static variable or function\nExample: static var count = 0',
      'onready': 'Initializes variable when node is ready\nExample: @onready var sprite = $Sprite2D',
      'export': 'Exposes variable to editor\nExample: @export var speed = 100.0',
      'tool': 'Runs script in editor\nExample: @tool',
      
      // Типы данных
      'void': 'No return type\nExample: func my_func() -> void',
      'int': 'Integer type\nExample: var count: int = 5',
      'float': 'Floating point number\nExample: var speed: float = 100.0',
      'String': 'Text string\nExample: var name: String = "Player"',
      'bool': 'Boolean true/false\nExample: var is_alive: bool = true',
      'Array': 'Dynamic array\nExample: var items: Array = [1, 2, 3]',
      'Dictionary': 'Key-value pairs\nExample: var data: Dictionary = {"key": "value"}',
      'Vector2': '2D vector\nExample: var position: Vector2 = Vector2(10, 20)',
      'Vector3': '3D vector\nExample: var position: Vector3 = Vector3(10, 20, 30)',
      'NodePath': 'Path to node\nExample: var path: NodePath = "Player/Sprite2D"',
      
      // Управляющие конструкции
      'if': 'Conditional statement\nExample: if health > 0:',
      'elif': 'Else if condition\nExample: elif health == 0:',
      'else': 'Else condition\nExample: else:',
      'for': 'Loop through items\nExample: for item in array:',
      'while': 'Loop while condition true\nExample: while condition:',
      'match': 'Pattern matching\nExample: match value:',
      'return': 'Return from function\nExample: return result',
      'break': 'Break out of loop\nExample: break',
      'continue': 'Continue to next iteration\nExample: continue',
      'pass': 'Do nothing placeholder\nExample: pass',
      
      // Операторы
      'and': 'Logical AND\nExample: if a and b:',
      'or': 'Logical OR\nExample: if a or b:',
      'not': 'Logical NOT\nExample: if not condition:',
      'in': 'Check if in collection\nExample: if item in array:',
      'is': 'Type check\nExample: if node is Sprite2D:',
      'as': 'Type cast\nExample: var sprite = node as Sprite2D',
      'await': 'Wait for coroutine\nExample: await signal',
      'super': 'Call parent method\nExample: super._ready()',
      
      // Константы
      'null': 'Null/none value\nExample: var node = null',
      'true': 'Boolean true\nExample: var flag = true',
      'false': 'Boolean false\nExample: var flag = false',
      'self': 'Reference to current instance\nExample: self.position',
      'PI': 'Mathematical PI constant\nExample: var radians = angle * PI',
      'TAU': 'Mathematical TAU constant (2*PI)\nExample: var radians = angle * TAU',
      'INF': 'Infinity constant\nExample: var infinite = INF',
      'NAN': 'Not a Number constant\nExample: var invalid = NAN',
      
      // Встроенные функции
      'print': 'Prints message to console\nprint("Hello World")',
      'print_rich': 'Prints rich text to console\nprint_rich("[color=red]Error![/color]")',
      'print_debug': 'Prints debug message\nprint_debug("Debug info")',
      'push_error': 'Pushes error to console\npush_error("Error occurred")',
      'push_warning': 'Pushes warning to console\npush_warning("Warning message")',
      'assert': 'Asserts condition is true\nassert(condition, "Message")',
      'weakref': 'Creates weak reference\nvar ref = weakref(object)',
      
      'get_node': 'Gets node by path\nget_node("Player/Sprite2D")',
      'find_node': 'Finds node by name\nfind_node("Sprite2D")',
      'instantiate': 'Instantiates packed scene\ninstantiate(scene)',
      'preload': 'Preloads resource at compile time\npreload("res://icon.png")',
      'load': 'Loads resource at runtime\nload("res://scene.tscn")',
      'queue_free': 'Queues node for deletion\nqueue_free()',
      
      'get_tree': 'Gets scene tree\nget_tree()',
      'get_viewport': 'Gets viewport\nget_viewport()',
      'get_window': 'Gets window\nget_window()',
      'add_child': 'Adds child node\nadd_child(node)',
      'remove_child': 'Removes child node\nremove_child(node)',
      'get_child': 'Gets child by index\nget_child(0)',
      'get_children': 'Gets all children\nget_children()',
      'get_parent': 'Gets parent node\nget_parent()',
      
      'is_action_pressed': 'Checks if action pressed\nis_action_pressed("ui_accept")',
      'is_action_just_pressed': 'Checks if action just pressed\nis_action_just_pressed("ui_accept")',
      'is_action_just_released': 'Checks if action just released\nis_action_just_released("ui_accept")',
      'get_action_strength': 'Gets action strength\nget_action_strength("ui_left")',
      'get_axis': 'Gets input axis\nget_axis("ui_left", "ui_right")',
      'get_vector': 'Gets input vector\nget_vector("ui_left", "ui_right", "ui_up", "ui_down")',
      'get_mouse_position': 'Gets mouse position\nget_mouse_position()',
      'warp_mouse': 'Warps mouse position\nwarp_mouse(position)',
      
      // Математические функции
      'abs': 'Absolute value\nabs(-5) = 5',
      'sin': 'Sine function\nsin(angle)',
      'cos': 'Cosine function\ncos(angle)',
      'tan': 'Tangent function\ntan(angle)',
      'sqrt': 'Square root\nsqrt(16) = 4',
      'pow': 'Power function\npow(2, 3) = 8',
      'max': 'Maximum value\nmax(1, 5) = 5',
      'min': 'Minimum value\nmin(1, 5) = 1',
      'clamp': 'Clamp value between min and max\nclamp(value, 0, 100)',
      'lerp': 'Linear interpolation\nlerp(start, end, weight)',
      'rad_to_deg': 'Radians to degrees\nrad_to_deg(PI) = 180',
      'deg_to_rad': 'Degrees to radians\ndeg_to_rad(180) = PI',
      
      // Случайные функции
      'randf': 'Random float 0.0 to 1.0\nrandf()',
      'randi': 'Random integer\nrandi()',
      'randf_range': 'Random float in range\nrandf_range(0.0, 100.0)',
      'randi_range': 'Random integer in range\nrandi_range(0, 100)',
      'randomize': 'Randomizes seed\nrandomize()',
      'seed': 'Sets random seed\nseed(12345)',
      
      // Сигналы Godot
      '_ready': 'Called when node enters scene tree',
      '_process': 'Called every frame\ndelta: time since last frame',
      '_physics_process': 'Called every physics frame\ndelta: fixed time step',
      '_input': 'Called when input event occurs\nevent: InputEvent',
      '_unhandled_input': 'Called for unhandled input events\nevent: InputEvent',
      '_draw': 'Called when CanvasItem needs redraw',
      '_enter_tree': 'Called when node enters scene tree',
      '_exit_tree': 'Called when node exits scene tree',
      
      // Аннотации
      '@export': 'Exposes variable to editor',
      '@export_range': 'Exports variable with range\n@export_range(0, 100)',
      '@export_enum': 'Exports variable as enum\n@export_enum("Option1", "Option2")',
      '@export_file': 'Exports file path\n@export_file("*.png")',
      '@export_dir': 'Exports directory path\n@export_dir',
      '@export_group': 'Creates group in inspector\n@export_group("Movement")',
      '@export_category': 'Creates category in inspector\n@export_category("Physics")',
      '@export_subgroup': 'Creates subgroup in inspector\n@export_subgroup("Advanced")',
      '@onready': 'Initializes variable when node is ready',
      '@tool': 'Runs script in editor',
      '@rpc': 'Marks function for remote calls\n@rpc("any_peer")',
      
      // Константы ввода
      'KEY_SPACE': 'Space key',
      'KEY_ENTER': 'Enter key',
      'KEY_ESCAPE': 'Escape key',
      'KEY_UP': 'Up arrow key',
      'KEY_DOWN': 'Down arrow key',
      'KEY_LEFT': 'Left arrow key',
      'KEY_RIGHT': 'Right arrow key',
      'MOUSE_BUTTON_LEFT': 'Left mouse button',
      'MOUSE_BUTTON_RIGHT': 'Right mouse button',
      'MOUSE_BUTTON_MIDDLE': 'Middle mouse button',
      'JOY_BUTTON_A': 'Gamepad A button',
      'JOY_BUTTON_B': 'Gamepad B button',
      'JOY_BUTTON_X': 'Gamepad X button',
      'JOY_BUTTON_Y': 'Gamepad Y button'
    };
    
    localStorage.setItem('gdscript_documentation', JSON.stringify(documentation));
    console.log('✅ Documentation added!');
  }

  // 6. ФОРМАТТЕР КОДА - ПОЛНАЯ ВЕРСИЯ
  addCodeFormatter() {
    // Теперь форматтер регистрируется в registerFormatter()
    console.log('✅ GDScript formatter setup complete!');
  }

  // 6.1 ЛОГИКА ФОРМАТТИРОВАНИЯ GDScript
  formatGDScriptCode(code) {
    // Улучшенное авто-форматирование GDScript
    let formatted = code;
    
    // 1. Нормализация отступов (табы → пробелы или наоборот)
    const useTabs = true; // GDScript использует табы
    const tabSize = 4;
    
    // 2. Убираем лишние пробелы в конце строк
    formatted = formatted.replace(/[ \t]+\n/g, '\n');
    
    // 3. Автоматические отступы после :
    formatted = formatted.replace(/(\:)\s*\n/g, '$1\n\t');
    
    // 4. Обработка пустых строк
    formatted = formatted.replace(/\n\s*\n\s*\n/g, '\n\n'); // Макс 2 пустые строки подряд
    
    // 5. Обработка пробелов вокруг операторов
    formatted = formatted.replace(/\s*([=+\-*\/<>!]=?)\s*/g, ' $1 ');
    formatted = formatted.replace(/([^ ])\s*([=+\-*\/<>!]=?)\s*/g, '$1 $2 ');
    formatted = formatted.replace(/\s*([=+\-*\/<>!]=?)\s*([^ ])/g, ' $1 $2');
    
    // 6. Пробелы после запятых
    formatted = formatted.replace(/,(\S)/g, ', $1');
    
    // 7. Пробелы вокруг комментариев
    formatted = formatted.replace(/([^\s#])(#)/g, '$1 $2');
    
    // 8. Интеллектуальное выравнивание блоков
    const lines = formatted.split('\n');
    let indentLevel = 0;
    const formattedLines = [];
    let inMultilineString = false;
    let multilineStringChar = '';
    
    for (let i = 0; i < lines.length; i++) {
      let line = lines[i].trim();
      
      // Пропускаем пустые строки в многострочных строках
      if (inMultilineString) {
        formattedLines.push('\t'.repeat(indentLevel) + line);
        if (line.includes(multilineStringChar)) {
          inMultilineString = false;
        }
        continue;
      }
      
      // Проверяем начало многострочной строки
      if (line.startsWith('"""') || line.startsWith("'''")) {
        inMultilineString = true;
        multilineStringChar = line.substring(0, 3);
        formattedLines.push('\t'.repeat(indentLevel) + line);
        continue;
      }
      
      // Уменьшаем отступ после определенных конструкций
      if (line.match(/^(pass|return|break|continue)$/) && indentLevel > 0) {
        indentLevel = Math.max(0, indentLevel - 1);
      }
      
      // Уменьшаем отступ для elif/else
      if (line.startsWith('elif ') || line.startsWith('else:')) {
        indentLevel = Math.max(0, indentLevel - 1);
      }
      
      // Добавляем текущий отступ
      const indent = useTabs ? '\t'.repeat(indentLevel) : ' '.repeat(indentLevel * tabSize);
      formattedLines.push(indent + line);
      
      // Увеличиваем отступ после :
      if (line.endsWith(':') && !line.startsWith('#')) {
        indentLevel++;
      }
      
      // Увеличиваем отступ для продолжения строк
      if (line.endsWith('\\')) {
        indentLevel++;
      }
    }
    
    formatted = formattedLines.join('\n');
    
    // 9. Обработка импортов (если будут добавлены в будущем)
    formatted = this.formatImports(formatted);
    
    // 10. Финальная очистка
    formatted = formatted.replace(/\n{3,}/g, '\n\n'); // Убираем лишние пустые строки
    
    return formatted;
  }

  formatImports(code) {
    // Заготовка для будущей поддержки импортов
    return code;
  }

  // 7. ЛИНТЕР - ПОЛНАЯ ВЕРСИЯ
  addLinter() {
    const gdscriptLinter = {
      checkCode: function(code) {
        const warnings = [];
        const lines = code.split('\n');
        let inMultilineString = false;
        let multilineStringChar = '';
        
        // Регулярные выражения для проверок
        const unusedVarRegex = /var\s+(\w+)/g;
        const functionReturnRegex = /func\s+(\w+)/g;
        const longLineRegex = /.{101,}/; // Более 100 символов
        const magicNumberRegex = /\b(\d+)\b(?!\.\d)/g; // Магические числа
        const todoCommentRegex = /#\s*(TODO|FIXME|XXX|HACK|BUG)/gi;
        
        lines.forEach((line, index) => {
          const lineNumber = index + 1;
          const trimmedLine = line.trim();
          
          // Пропускаем многострочные строки
          if (inMultilineString) {
            if (trimmedLine.includes(multilineStringChar)) {
              inMultilineString = false;
            }
            return;
          }
          
          if (trimmedLine.startsWith('"""') || trimmedLine.startsWith("'''")) {
            inMultilineString = true;
            multilineStringChar = trimmedLine.substring(0, 3);
            return;
          }
          
          // Проверка 1: Длинные строки
          if (longLineRegex.test(line) && !trimmedLine.startsWith('#')) {
            warnings.push({
              line: lineNumber,
              message: `Line too long (${line.length} characters)`,
              type: 'warning',
              severity: 'info'
            });
          }
          
          // Проверка 2: TODO комментарии
          const todoMatch = trimmedLine.match(todoCommentRegex);
          if (todoMatch) {
            warnings.push({
              line: lineNumber,
              message: `${todoMatch[0].toUpperCase()} comment found`,
              type: 'todo',
              severity: 'info'
            });
          }
          
          // Проверка 3: Неиспользуемые переменные (упрощенная)
          if (trimmedLine.includes('var ') && !trimmedLine.includes('@export') && !trimmedLine.includes('@onready')) {
            const varMatches = [...trimmedLine.matchAll(unusedVarRegex)];
            varMatches.forEach(match => {
              const varName = match[1];
              // Простая проверка - если переменная используется менее 2 раз
              const usageCount = (code.match(new RegExp(`\\b${varName}\\b`, 'g')) || []).length;
              if (usageCount < 2) {
                warnings.push({
                  line: lineNumber,
                  message: `Variable '${varName}' might be unused`,
                  type: 'unused_variable',
                  severity: 'warning'
                });
              }
            });
          }
          
          // Проверка 4: Функции без возвращаемого типа
          if (trimmedLine.startsWith('func ') && !trimmedLine.includes('->')) {
            const funcMatch = trimmedLine.match(/func\s+(\w+)/);
            if (funcMatch && !funcMatch[1].startsWith('_')) {
              warnings.push({
                line: lineNumber,
                message: `Function '${funcMatch[1]}' missing return type annotation`,
                type: 'missing_return_type',
                severity: 'info'
              });
            }
          }
          
          // Проверка 5: Магические числа
          const numberMatches = [...trimmedLine.matchAll(magicNumberRegex)];
          numberMatches.forEach(match => {
            const number = match[1];
            // Игнорируем 0, 1 и числа в экспортах
            if (number !== '0' && number !== '1' && !trimmedLine.includes('@export')) {
              warnings.push({
                line: lineNumber,
                message: `Magic number: ${number}`,
                type: 'magic_number',
                severity: 'info'
              });
            }
          });
          
          // Проверка 6: Отсутствие пробелов после запятых
          if (trimmedLine.match(/,[^\s]/) && !trimmedLine.match(/","/)) {
            warnings.push({
              line: lineNumber,
              message: 'Missing space after comma',
              type: 'formatting',
              severity: 'info'
            });
          }
          
          // Проверка 7: Неправильные отступы
          const expectedIndent = (line.match(/^\s*/) || [''])[0];
          if (expectedIndent.includes(' ') && !expectedIndent.includes('\t')) {
            warnings.push({
              line: lineNumber,
              message: 'Use tabs for indentation, not spaces',
              type: 'indentation',
              severity: 'warning'
            });
          }
          
          // Проверка 8: Слишком сложные выражения
          const operatorCount = (trimmedLine.match(/[+\-*\/%=<>!&|]{1,2}/g) || []).length;
          if (operatorCount > 3 && !trimmedLine.startsWith('#')) {
            warnings.push({
              line: lineNumber,
              message: 'Complex expression - consider breaking it down',
              type: 'complex_expression',
              severity: 'info'
            });
          }
          
          // Проверка 9: Длинные цепочки методов
          const methodChainCount = (trimmedLine.match(/\.\w+\(/g) || []).length;
          if (methodChainCount > 3) {
            warnings.push({
              line: lineNumber,
              message: 'Long method chain - consider breaking it down',
              type: 'method_chain',
              severity: 'info'
            });
          }
          
          // Проверка 10: Глубокий уровень вложенности
          const indentLevel = (line.match(/^\s*/) || [''])[0].length / 4; // Предполагаем табы по 4 пробела
          if (indentLevel > 4) {
            warnings.push({
              line: lineNumber,
              message: `Deep nesting (level ${indentLevel}) - consider refactoring`,
              type: 'deep_nesting',
              severity: 'warning'
            });
          }
        });
        
        // Дополнительные проверки на уровне всего кода
        this.addGlobalChecks(code, warnings);
        
        return warnings;
      },
      
      addGlobalChecks: function(code, warnings) {
        // Проверка 11: Отсутствие основных функций
        if (!code.includes('_ready') && code.includes('extends Node')) {
          warnings.push({
            line: 1,
            message: 'Consider adding _ready() function',
            type: 'missing_ready',
            severity: 'info'
          });
        }
        
        // Проверка 12: Неиспользуемые импорты (если будут)
        const importMatches = code.match(/^extends\s+(\w+)/gm) || [];
        if (importMatches.length > 1) {
          warnings.push({
            line: 1,
            message: 'Multiple extends statements found',
            type: 'multiple_extends',
            severity: 'error'
          });
        }
        
        // Проверка 13: Циклические зависимости (упрощенная)
        const classNames = [...code.matchAll(/class_name\s+(\w+)/g)].map(m => m[1]);
        classNames.forEach(className => {
          if (code.includes(`extends ${className}`)) {
            warnings.push({
              line: 1,
              message: `Possible circular dependency with class ${className}`,
              type: 'circular_dependency',
              severity: 'error'
            });
          }
        });
        
        // Проверка 14: Слишком большой файл
        const lineCount = code.split('\n').length;
        if (lineCount > 500) {
          warnings.push({
            line: 1,
            message: `File is too large (${lineCount} lines) - consider splitting into multiple files`,
            type: 'file_size',
            severity: 'warning'
          });
        }
        
        // Проверка 15: Слишком много публичных методов
        const publicMethodCount = (code.match(/func\s+(\w+)/g) || []).length;
        const privateMethodCount = (code.match(/func\s+_(\w+)/g) || []).length;
        if (publicMethodCount > 10) {
          warnings.push({
            line: 1,
            message: `Many public methods (${publicMethodCount}) - consider making some private`,
            type: 'many_public_methods',
            severity: 'info'
          });
        }
      },
      
      // Методы для исправления проблем
      getFixes: function(warning, code) {
        const fixes = [];
        const lines = code.split('\n');
        
        switch (warning.type) {
          case 'missing_space_after_comma':
            fixes.push({
              name: 'Add space after comma',
              apply: function() {
                const line = lines[warning.line - 1];
                return line.replace(/,(\S)/g, ', $1');
              }
            });
            break;
            
          case 'unused_variable':
            fixes.push({
              name: 'Remove unused variable',
              apply: function() {
                return code; // Безопаснее не удалять автоматически
              }
            });
            break;
            
          case 'magic_number':
            fixes.push({
              name: 'Extract to constant',
              apply: function() {
                return code; // Сложно автоматизировать
              }
            });
            break;
        }
        
        return fixes;
      }
    };
    
    localStorage.setItem('gdscript_linter', JSON.stringify(gdscriptLinter));
    console.log('✅ GDScript linter added!');
  }

  // 8. ИНТЕГРАЦИЯ С GODOT - ПОЛНАЯ ВЕРСИЯ
  addGodotIntegration() {
    // Полная структура проекта Godot
    const godotProjectStructure = {
      'project.godot': 'Main project configuration file',
      '.godot/': 'Godot cache and temporary files (auto-generated)',
      'addons/': 'Plugins and extensions',
      'assets/': 'Game assets (images, sounds, models, etc.)',
      'audio/': 'Sound effects and music',
      'fonts/': 'Font files',
      'icons/': 'Application icons',
      'images/': 'Textures and sprites',
      'models/': '3D models',
      'scenes/': 'Scene files (.tscn)',
      'scripts/': 'GDScript files (.gd)',
      'shaders/': 'Shader files (.gdshader)',
      'translations/': 'Localization files',
      'ui/': 'User interface themes and resources',
      'docs/': 'Documentation',
      'export_presets.cfg': 'Export configurations',
      'export_templates.cfg': 'Export templates configuration'
    };
    
    // Шаблоны файлов Godot
    const godotFileTemplates = {
      'scene.tscn': `[gd_scene load_steps=2 format=3 uid="uid://bvxmw3jqptp62"]\n\n[ext_resource type="Script" path="res://script.gd" id="1_script"]\n\n[node name="Node" type="Node"]\nscript = ExtResource("1_script")`,
      
      'resource.tres': `[gd_resource type="Resource" format=3]\n\n[resource]`,
      
      'shader.gdshader': `shader_type canvas_item;\n\nvoid fragment() {\n\tCOLOR = vec4(1.0);\n}`,
      
      'theme.tres': `[gd_resource type="Theme" format=3]\n\n[resource]`
    };
    
    // Быстрые команды Godot Editor
    const godotCommands = [
      { name: 'Run Project', command: 'F5 or Project → Run', description: 'Run the current project' },
      { name: 'Stop Project', command: 'F8 or Project → Stop', description: 'Stop the running project' },
      { name: 'Debug Project', command: 'F6 or Debug → Start Debugging', description: 'Run with debugger' },
      { name: 'Reload Project', command: 'F7 or Project → Reload Current Project', description: 'Reload the project' },
      { name: 'Create New Scene', command: 'Ctrl + A or Scene → New Scene', description: 'Create a new scene' },
      { name: 'Create New Script', command: 'Ctrl + Shift + A or File → New Script', description: 'Create a new script' },
      { name: 'Create New Resource', command: 'Ctrl + R or File → New Resource', description: 'Create a new resource' },
      { name: 'Save Scene', command: 'Ctrl + S or File → Save Scene', description: 'Save current scene' },
      { name: 'Save All', command: 'Ctrl + Shift + S or File → Save All', description: 'Save all scenes' },
      { name: 'Open Project Settings', command: 'Ctrl + Alt + P or Project → Project Settings', description: 'Open project settings' },
      { name: 'Open Editor Settings', command: 'Ctrl + , or Editor → Editor Settings', description: 'Open editor settings' },
      { name: 'Toggle Fullscreen', command: 'F11 or Window → Toggle Fullscreen', description: 'Toggle fullscreen mode' },
      { name: 'Toggle Console', command: 'Ctrl + ` or Editor → Toggle Console', description: 'Toggle debug console' },
      { name: 'Search Help', command: 'F1 or Help → Search Help', description: 'Search documentation' },
      { name: 'Open Documentation', command: 'F1 or Help → Online Documentation', description: 'Open online docs' },
      { name: 'Export Project', command: 'Ctrl + F7 or Project → Export', description: 'Export project' }
    ];
    
    // Шорткаты для создания узлов
    const godotNodeShortcuts = [
      { node: 'Node2D', shortcut: 'Ctrl + Shift + A → Node2D', description: 'Create 2D node' },
      { node: 'Sprite2D', shortcut: 'Ctrl + Shift + A → Sprite2D', description: 'Create 2D sprite' },
      { node: 'Camera2D', shortcut: 'Ctrl + Shift + A → Camera2D', description: 'Create 2D camera' },
      { node: 'Area2D', shortcut: 'Ctrl + Shift + A → Area2D', description: 'Create 2D area' },
      { node: 'Node3D', shortcut: 'Ctrl + Shift + A → Node3D', description: 'Create 3D node' },
      { node: 'MeshInstance3D', shortcut: 'Ctrl + Shift + A → MeshInstance3D', description: 'Create 3D mesh' },
      { node: 'Camera3D', shortcut: 'Ctrl + Shift + A → Camera3D', description: 'Create 3D camera' },
      { node: 'Control', shortcut: 'Ctrl + Shift + A → Control', description: 'Create UI control' },
      { node: 'Button', shortcut: 'Ctrl + Shift + A → Button', description: 'Create button' },
      { node: 'Label', shortcut: 'Ctrl + Shift + A → Label', description: 'Create label' }
    ];
    
    // Полезные сниппеты для project.godot
    const godotProjectSnippets = {
      'basic_config': `[application]\n\nconfig/name="My Game"\nconfig/description="A game made with Godot"\n\n[display]\n\nwindow/size/viewport_width=1152\nwindow/size/viewport_height=648\nwindow/size/resizable=true\n\n[input]\n\nui_up={
"deadzone": 0.5,
"events": [Object(InputEventKey,"resource_local_to_scene":false,"resource_name":"","device":0,"alt_pressed":false,"shift_pressed":false,"ctrl_pressed":false,"meta_pressed":false,"pressed":false,"keycode":0,"physical_keycode":0,"unicode":0,"echo":false,"script":null)]
}`,
      
      'android_export': `[android]\n\nmodules="org/godotengine/godot/GodotPayment,org/godotengine/godot/GodotAdMob"\n\n[rendering]\n\nvulkan/driver/nvidia_workaround=true\n\n[input]\n\nandroid_touch={
"deadzone": 0.1,
"events": [Object(InputEventScreenTouch,"resource_local_to_scene":false,"resource_name":"","device":0,"alt_pressed":false,"shift_pressed":false,"ctrl_pressed":false,"meta_pressed":false,"pressed":false,"position":Vector2(0, 0),"script":null)]
}`
    };
    
    localStorage.setItem('godot_project_structure', JSON.stringify(godotProjectStructure));
    localStorage.setItem('godot_file_templates', JSON.stringify(godotFileTemplates));
    localStorage.setItem('godot_commands', JSON.stringify(godotCommands));
    localStorage.setItem('godot_node_shortcuts', JSON.stringify(godotNodeShortcuts));
    localStorage.setItem('godot_project_snippets', JSON.stringify(godotProjectSnippets));
    
    console.log('✅ Godot integration added!');
  }
  
  // 9. ТЕМЫ ДЛЯ GDScript - ПОЛНАЯ ВЕРСИЯ
  addThemes() {
    const gdscriptThemes = {
      'godot_dark': {
        name: 'Godot Dark',
        type: 'dark',
        colors: {
          'background': '#2b2b2b',
          'foreground': '#a9b7c6',
          'selection': '#214283',
          'cursor': '#bbbbbb',
          'comment': '#6a9955',
          'keyword': '#569cd6',
          'function': '#dcdcaa',
          'string': '#ce9178',
          'number': '#b5cea8',
          'type': '#4ec9b0',
          'variable': '#9cdcfe',
          'constant': '#4fc1ff',
          'operator': '#d4d4d4',
          'builtin': '#4ec9b0',
          'class_name': '#4ec9b0',
          'annotation': '#cc7832',
          'error': '#ff6b68',
          'warning': '#d7ba7d'
        }
      },
      'godot_light': {
        name: 'Godot Light', 
        type: 'light',
        colors: {
          'background': '#ffffff',
          'foreground': '#000000',
          'selection': '#add6ff',
          'cursor': '#000000',
          'comment': '#008000',
          'keyword': '#0000ff',
          'function': '#795e26',
          'string': '#a31515',
          'number': '#098658',
          'type': '#267f99',
          'variable': '#001080',
          'constant': '#0070c1',
          'operator': '#000000',
          'builtin': '#267f99',
          'class_name': '#267f99',
          'annotation': '#af00db',
          'error': '#e51400',
          'warning': '#795e26'
        }
      },
      'monokai': {
        name: 'Monokai',
        type: 'dark',
        colors: {
          'background': '#272822',
          'foreground': '#f8f8f2',
          'selection': '#49483e',
          'cursor': '#f8f8f0',
          'comment': '#75715e',
          'keyword': '#f92672',
          'function': '#a6e22e',
          'string': '#e6db74',
          'number': '#ae81ff',
          'type': '#66d9ef',
          'variable': '#f8f8f2',
          'constant': '#ae81ff',
          'operator': '#f8f8f2',
          'builtin': '#66d9ef',
          'class_name': '#a6e22e',
          'annotation': '#fd971f',
          'error': '#f92672',
          'warning': '#fd971f'
        }
      },
      'solarized_dark': {
        name: 'Solarized Dark',
        type: 'dark',
        colors: {
          'background': '#002b36',
          'foreground': '#839496',
          'selection': '#073642',
          'cursor': '#839496',
          'comment': '#586e75',
          'keyword': '#859900',
          'function': '#b58900',
          'string': '#2aa198',
          'number': '#d33682',
          'type': '#b58900',
          'variable': '#839496',
          'constant': '#d33682',
          'operator': '#839496',
          'builtin': '#cb4b16',
          'class_name': '#b58900',
          'annotation': '#cb4b16',
          'error': '#dc322f',
          'warning': '#b58900'
        }
      },
      'solarized_light': {
        name: 'Solarized Light',
        type: 'light',
        colors: {
          'background': '#fdf6e3',
          'foreground': '#657b83',
          'selection': '#eee8d5',
          'cursor': '#657b83',
          'comment': '#93a1a1',
          'keyword': '#859900',
          'function': '#b58900',
          'string': '#2aa198',
          'number': '#d33682',
          'type': '#b58900',
          'variable': '#657b83',
          'constant': '#d33682',
          'operator': '#657b83',
          'builtin': '#cb4b16',
          'class_name': '#b58900',
          'annotation': '#cb4b16',
          'error': '#dc322f',
          'warning': '#b58900'
        }
      },
      'dracula': {
        name: 'Dracula',
        type: 'dark',
        colors: {
          'background': '#282a36',
          'foreground': '#f8f8f2',
          'selection': '#44475a',
          'cursor': '#f8f8f2',
          'comment': '#6272a4',
          'keyword': '#ff79c6',
          'function': '#50fa7b',
          'string': '#f1fa8c',
          'number': '#bd93f9',
          'type': '#8be9fd',
          'variable': '#f8f8f2',
          'constant': '#bd93f9',
          'operator': '#ff79c6',
          'builtin': '#8be9fd',
          'class_name': '#50fa7b',
          'annotation': '#ffb86c',
          'error': '#ff5555',
          'warning': '#ffb86c'
        }
      },
      'nord': {
        name: 'Nord',
        type: 'dark',
        colors: {
          'background': '#2e3440',
          'foreground': '#d8dee9',
          'selection': '#434c5e',
          'cursor': '#d8dee9',
          'comment': '#616e88',
          'keyword': '#81a1c1',
          'function': '#a3be8c',
          'string': '#ebcb8b',
          'number': '#b48ead',
          'type': '#88c0d0',
          'variable': '#d8dee9',
          'constant': '#b48ead',
          'operator': '#81a1c1',
          'builtin': '#88c0d0',
          'class_name': '#a3be8c',
          'annotation': '#d08770',
          'error': '#bf616a',
          'warning': '#ebcb8b'
        }
      }
    };

    // CSS стили для тем
    const themeStyles = `
      .gdscript-godot-dark {
        background-color: #2b2b2b;
        color: #a9b7c6;
      }
      .gdscript-godot-dark .ace_comment { color: #6a9955; }
      .gdscript-godot-dark .ace_keyword { color: #569cd6; }
      .gdscript-godot-dark .ace_support.function { color: #dcdcaa; }
      .gdscript-godot-dark .ace_string { color: #ce9178; }
      .gdscript-godot-dark .ace_constant.ace_numeric { color: #b5cea8; }
      .gdscript-godot-dark .ace_support.ace_type { color: #4ec9b0; }
      
      .gdscript-godot-light {
        background-color: #ffffff;
        color: #000000;
      }
      .gdscript-godot-light .ace_comment { color: #008000; }
      .gdscript-godot-light .ace_keyword { color: #0000ff; }
      .gdscript-godot-light .ace_support.function { color: #795e26; }
      .gdscript-godot-light .ace_string { color: #a31515; }
      .gdscript-godot-light .ace_constant.ace_numeric { color: #098658; }
      .gdscript-godot-light .ace_support.ace_type { color: #267f99; }
    `;

    // Сохраняем темы и стили
    localStorage.setItem('gdscript_themes', JSON.stringify(gdscriptThemes));
    localStorage.setItem('gdscript_theme_styles', themeStyles);
    
    // Добавляем стили в документ
    const styleElement = document.createElement('style');
    styleElement.textContent = themeStyles;
    document.head.appendChild(styleElement);
    
    console.log('✅ GDScript themes added!');
  }

  // 10. КОНТЕКСТНЫЕ ХОТКЕИ
  addContextualHotkeys() {
    const hotkeys = {
      // Основные хоткеи для GDScript
      'ctrl+space': 'Trigger autocompletion',
      'ctrl+shift+space': 'Show function documentation',
      'ctrl+shift+f': 'Format GDScript code',
      'ctrl+/': 'Toggle comment for selected lines',
      'ctrl+d': 'Duplicate current line',
      'ctrl+shift+d': 'Delete current line',
      'ctrl+shift+up': 'Move line up',
      'ctrl+shift+down': 'Move line up',
      'alt+up': 'Scroll line up',
      'alt+down': 'Scroll line down',
      
      // Навигация по коду
      'ctrl+g': 'Go to line',
      'ctrl+shift+o': 'Show symbol outline',
      'ctrl+f': 'Find in file',
      'ctrl+h': 'Replace in file',
      'ctrl+shift+f': 'Find in project',
      'ctrl+shift+h': 'Replace in project',
      
      // Рефакторинг
      'f2': 'Rename symbol',
      'ctrl+shift+r': 'Refactor extract variable',
      'ctrl+shift+m': 'Refactor extract method',
      
      // Отладка
      'f9': 'Toggle breakpoint',
      'f10': 'Step over',
      'f11': 'Step into',
      'shift+f11': 'Step out'
    };

    // Быстрые шаблоны кода
    const quickTemplates = {
      'class': 'class_name {ClassName}\nextends Node\n\nfunc _ready():\n\tpass',
      'func': 'func {function_name}() -> void:\n\tpass',
      'loop': 'for {item} in {array}:\n\tpass',
      'if': 'if {condition}:\n\tpass',
      'signal': 'signal {signal_name}',
      'export': '@export var {variable_name}: {type} = {default_value}'
    };

    localStorage.setItem('gdscript_hotkeys', JSON.stringify(hotkeys));
    localStorage.setItem('gdscript_quick_templates', JSON.stringify(quickTemplates));
    console.log('✅ Contextual hotkeys added!');
  }

  // 11. СИСТЕМА ПЛАГИНОВ ДЛЯ РАСШИРЕНИЙ
  addPluginSystem() {
    const pluginAPI = {
      // API для расширений плагина
      registerGDScriptTool: function(name, callback) {
        console.log(`🔧 Registered GDScript tool: ${name}`);
      },
      
      registerCodeAction: function(pattern, action) {
        console.log(`🔧 Registered code action for: ${pattern}`);
      },
      
      registerTemplate: function(name, template) {
        console.log(`🔧 Registered template: ${name}`);
      },
      
      // Хуки для расширений
      hooks: {
        beforeSave: [],
        afterSave: [],
        beforeFormat: [],
        afterFormat: [],
        onFileOpen: [],
        onFileClose: []
      },
      
      addHook: function(hookName, callback) {
        if (this.hooks[hookName]) {
          this.hooks[hookName].push(callback);
        }
      },
      
      executeHooks: function(hookName, data) {
        if (this.hooks[hookName]) {
          this.hooks[hookName].forEach(callback => {
            try {
              callback(data);
            } catch (error) {
              console.error(`Hook error in ${hookName}:`, error);
            }
          });
        }
      }
    };

    localStorage.setItem('gdscript_plugin_api', JSON.stringify(pluginAPI));
    console.log('✅ Plugin system added!');
  }

  // 12. СИСТЕМА СТАТИСТИКИ И АНАЛИТИКИ
  addAnalytics() {
    const analytics = {
      track: function(event, data = {}) {
        // Безопасное отслеживание использования функций
        const stats = JSON.parse(localStorage.getItem('gdscript_stats') || '{}');
        
        if (!stats[event]) {
          stats[event] = 0;
        }
        stats[event]++;
        
        // Сохраняем только базовую статистику
        const safeStats = {
          autocompletion_used: stats.autocompletion_used || 0,
          snippets_used: stats.snippets_used || 0,
          formatting_used: stats.formatting_used || 0,
          files_created: stats.files_created || 0,
          total_edits: stats.total_edits || 0
        };
        
        localStorage.setItem('gdscript_stats', JSON.stringify(safeStats));
        
        console.log(`📊 Analytics: ${event}`, data);
      },
      
      getStats: function() {
        return JSON.parse(localStorage.getItem('gdscript_stats') || '{}');
      },
      
      resetStats: function() {
        localStorage.setItem('gdscript_stats', JSON.stringify({}));
      }
    };

    localStorage.setItem('gdscript_analytics', JSON.stringify(analytics));
    console.log('✅ Analytics system added!');
  }

  // 13. СИСТЕМА ОБНОВЛЕНИЙ И НАСТРОЕК
  addUpdateSystem() {
    const updateSystem = {
      version: '1.0.0',
      features: [
        'syntax_highlighting',
        'autocompletion', 
        'snippets',
        'documentation',
        'formatting',
        'linting',
        'themes',
        'godot_integration'
      ],
      
      checkForUpdates: function() {
        // В будущем можно добавить проверку обновлений
        return {
          updateAvailable: false,
          currentVersion: this.version,
          latestVersion: this.version
        };
      },
      
      getSettings: function() {
        return JSON.parse(localStorage.getItem('gdscript_settings') || '{}');
      },
      
      updateSettings: function(newSettings) {
        const currentSettings = this.getSettings();
        const updatedSettings = {...currentSettings, ...newSettings};
        localStorage.setItem('gdscript_settings', JSON.stringify(updatedSettings));
        return updatedSettings;
      },
      
      resetSettings: function() {
        const defaultSettings = {
          autocompletion: true,
          snippets: true,
          formatting: true,
          linting: true,
          theme: 'godot_dark',
          indent_size: 4,
          use_tabs: true
        };
        localStorage.setItem('gdscript_settings', JSON.stringify(defaultSettings));
        return defaultSettings;
      }
    };

    localStorage.setItem('gdscript_update_system', JSON.stringify(updateSystem));
    console.log('✅ Update system added!');
  }

  // 14. ДОПОЛНИТЕЛЬНЫЕ УТИЛИТЫ
  addUtilityFunctions() {
    const utilities = {
      // Генератор уникальных ID
      generateId: function() {
        return 'gdscript_' + Math.random().toString(36).substr(2, 9);
      },
      
      // Валидатор имен переменных
      isValidVariableName: function(name) {
        return /^[a-zA-Z_][a-zA-Z0-9_]*$/.test(name);
      },
      
      // Валидатор имен функций
      isValidFunctionName: function(name) {
        return /^[a-zA-Z_][a-zA-Z0-9_]*$/.test(name);
      },
      
      // Валидатор имен классов
      isValidClassName: function(name) {
        return /^[A-Z][a-zA-Z0-9_]*$/.test(name);
      },
      
      // Форматирование чисел
      formatNumber: function(num) {
        if (Number.isInteger(num)) {
          return num.toString();
        } else {
          return num.toFixed(3).replace(/\.?0+$/, '');
        }
      },
      
      // Экранирование строк
      escapeString: function(str) {
        return str.replace(/"/g, '\\"').replace(/\n/g, '\\n').replace(/\t/g, '\\t');
      },
      
      // Создание сниппета из выделенного кода
      createSnippetFromSelection: function(code, name) {
        return {
          name: name,
          content: code
        };
      },
      
      // Поиск всех переменных в коде
      findVariables: function(code) {
        const varRegex = /var\s+(\w+)/g;
        const variables = [];
        let match;
        
        while ((match = varRegex.exec(code)) !== null) {
          variables.push(match[1]);
        }
        
        return variables;
      },
      
      // Поиск всех функций в коде
      findFunctions: function(code) {
        const funcRegex = /func\s+(\w+)/g;
        const functions = [];
        let match;
        
        while ((match = funcRegex.exec(code)) !== null) {
          functions.push(match[1]);
        }
        
        return functions;
      },
      
      // Поиск всех сигналов в коде
      findSignals: function(code) {
        const signalRegex = /signal\s+(\w+)/g;
        const signals = [];
        let match;
        
        while ((match = signalRegex.exec(code)) !== null) {
          signals.push(match[1]);
        }
        
        return signals;
      },
      
      // Подсчет сложности кода (упрощенная метрика)
      calculateComplexity: function(code) {
        const lines = code.split('\n');
        let complexity = 0;
        
        lines.forEach(line => {
          const trimmed = line.trim();
          
          // Увеличиваем сложность за управляющие структуры
          if (trimmed.startsWith('if ') || trimmed.startsWith('elif ') || 
              trimmed.startsWith('for ') || trimmed.startsWith('while ')) {
            complexity += 2;
          }
          
          // Увеличиваем сложность за вложенность
          const indent = (line.match(/^\s*/) || [''])[0].length;
          complexity += Math.floor(indent / 4);
          
          // Увеличиваем сложность за сложные выражения
          const operators = (trimmed.match(/[+\-*\/%=<>!&|]{1,2}/g) || []).length;
          if (operators > 2) {
            complexity += 1;
          }
        });
        
        return complexity;
      }
    };

    localStorage.setItem('gdscript_utilities', JSON.stringify(utilities));
    console.log('✅ Utility functions added!');
  }

  // 15. УМНАЯ СИСТЕМА АВТО-ТАБУЛЯЦИИ
  addAutoIndentation() {
    try {
      if (typeof ace === 'undefined') {
        console.warn('⚠️ Ace editor not available for auto-indentation');
        return;
      }

      const defaultCommands = ace.require("ace/commands/default_commands");
      if (!defaultCommands || !defaultCommands.commandList) {
        console.warn('⚠️ Ace commands not available for auto-indentation');
        return;
      }
      
      const newlineCommand = defaultCommands.commandList.find(cmd => cmd.name === 'newline');
      if (!newlineCommand) {
        console.warn('⚠️ newline command not found');
        return;
      }

      const originalExec = newlineCommand.exec;
      const self = this;
      
      newlineCommand.exec = function(editor) {
        try {
          const session = editor.session;
          const cursor = editor.getCursorPosition();
          const line = session.getLine(cursor.row);
          const beforeCursor = line.substring(0, cursor.column);
          const afterCursor = line.substring(cursor.column);
          
          // Умная логика авто-табуляции
          const newIndent = self.calculateAutoIndent(editor, session, cursor, line, beforeCursor, afterCursor);
          
          // Выполняем оригинальную команду
          originalExec.call(this, editor);
          
          // Устанавливаем правильный отступ
          self.applyAutoIndent(editor, session, cursor, newIndent);
        } catch (error) {
          console.error('Auto-indentation error:', error);
          // В случае ошибки выполняем стандартное поведение
          originalExec.call(this, editor);
        }
      };
      
      console.log('✅ Auto-indentation system installed!');
    } catch (error) {
      console.error('❌ Auto-indentation setup failed:', error);
    }
  }

  calculateAutoIndent(editor, session, cursor, line, beforeCursor, afterCursor) {
    const currentIndent = this.getCurrentIndent(line);
    let newIndent = currentIndent;
    
    // Логика определения нового отступа
    const trimmedBefore = beforeCursor.trim();
    const trimmedAfter = afterCursor.trim();
    const trimmedLine = line.trim();
    
    // 1. Авто-табуляция после двоеточия
    if (trimmedBefore.endsWith(':') && !trimmedBefore.endsWith('::')) {
      newIndent += 1;
    }
    
    // 2. Авто-табуляция для продолжения строк
    if (trimmedBefore.endsWith('\\')) {
      newIndent += 1;
    }
    
    // 3. Авто-табуляция для открывающих скобок
    if (trimmedBefore.endsWith('(') || trimmedBefore.endsWith('[') || trimmedBefore.endsWith('{')) {
      newIndent += 1;
    }
    
    // 4. Уменьшение отступа для закрывающих скобок
    if (trimmedAfter.startsWith(')') || trimmedAfter.startsWith(']') || trimmedAfter.startsWith('}')) {
      newIndent = Math.max(0, newIndent - 1);
    }
    
    // 5. Уменьшение отступа для elif/else
    if (trimmedAfter.startsWith('elif ') || trimmedAfter.startsWith('else:')) {
      newIndent = Math.max(0, newIndent - 1);
    }
    
    // 6. Уменьшение отступа после pass/return/break/continue
    const endKeywords = ['pass', 'return', 'break', 'continue'];
    if (endKeywords.some(keyword => trimmedLine === keyword)) {
      newIndent = Math.max(0, newIndent - 1);
    }
    
    // 7. Сохранение отступа для многострочных строк
    if (this.isInMultilineString(session, cursor.row)) {
      newIndent = currentIndent; // Сохраняем текущий отступ
    }
    
    // 8. Специальные случаи для match
    if (trimmedLine.startsWith('match ')) {
      newIndent += 1;
    }
    
    return newIndent;
  }

  applyAutoIndent(editor, session, cursor, indentLevel) {
    try {
      const currentRow = cursor.row + 1; // +1 потому что мы уже на новой строке
      const currentLine = session.getLine(currentRow);
      const currentIndent = this.getCurrentIndent(currentLine);
      
      // Если текущий отступ не совпадает с расчетным, исправляем
      if (currentIndent !== indentLevel) {
        const newLine = '\t'.repeat(indentLevel) + currentLine.trim();
        session.replace({
          start: { row: currentRow, column: 0 },
          end: { row: currentRow, column: currentLine.length }
        }, newLine);
        
        // Перемещаем курсор после отступа
        editor.moveCursorTo(currentRow, indentLevel);
      }
    } catch (error) {
      console.error('Apply auto-indent error:', error);
    }
  }

  getCurrentIndent(line) {
    const match = line.match(/^(\t*)/);
    return match ? match[1].length : 0;
  }

  isInMultilineString(session, row) {
    try {
      const tokens = session.getTokens(row);
      let inString = false;
      let stringType = '';
      
      for (let token of tokens) {
        if (token.type === 'string' && !inString) {
          inString = true;
          stringType = token.value.substring(0, 3); // """, '''
        } else if (inString && token.value.includes(stringType)) {
          inString = false;
        }
      }
      
      return inString;
    } catch (error) {
      console.error('Multiline string check error:', error);
      return false;
    }
  }

  // 16. УМНАЯ СИСТЕМА ЗАКРЫТИЯ СКОБОК И КАВЫЧЕК
  addAutoClosing() {
    try {
      if (typeof ace === 'undefined') {
        console.warn('⚠️ Ace editor not available for auto-closing');
        return;
      }

      // Ждем пока редактор будет доступен
      setTimeout(() => {
        if (!window.editor) {
          console.warn('⚠️ Editor not available for auto-closing');
          return;
        }

        const editor = window.editor;
        const self = this;
        
        const autoClosingPairs = {
          '(': ')',
          '[': ']',
          '{': '}',
          '"': '"',
          "'": "'",
          '`': '`'
        };
        
        editor.commands.on('afterExec', (e) => {
          if (e.command.name === 'insertstring') {
            const editor = e.editor;
            const char = e.args;
            
            if (autoClosingPairs[char]) {
              self.handleAutoClosing(editor, char, autoClosingPairs[char]);
            }
          }
        });
        
        console.log('✅ Auto-closing system installed!');
      }, 1000);
    } catch (error) {
      console.error('❌ Auto-closing setup failed:', error);
    }
  }

  handleAutoClosing(editor, openChar, closeChar) {
    try {
      const session = editor.session;
      const cursor = editor.getCursorPosition();
      const line = session.getLine(cursor.row);
      const beforeCursor = line.substring(0, cursor.column);
      const afterCursor = line.substring(cursor.column);
      
      // Проверяем, нужно ли автозакрытие
      if (this.shouldAutoClose(editor, openChar, closeChar, beforeCursor, afterCursor)) {
        // Вставляем закрывающий символ
        session.insert(cursor, closeChar);
        
        // Возвращаем курсор между символами
        editor.moveCursorTo(cursor.row, cursor.column);
      }
    } catch (error) {
      console.error('Auto-closing error:', error);
    }
  }

  shouldAutoClose(editor, openChar, closeChar, beforeCursor, afterCursor) {
    try {
      // Не автозакрываем, если курсор уже перед закрывающим символом
      if (afterCursor.startsWith(closeChar)) {
        return false;
      }
      
      // Не автозакрываем в строках и комментариях
      if (this.isInStringOrComment(editor)) {
        return false;
      }
      
      // Для кавычек - особые правила
      if (openChar === '"' || openChar === "'" || openChar === '`') {
        return this.shouldAutoCloseQuotes(editor, openChar, beforeCursor, afterCursor);
      }
      
      // Для скобок - всегда автозакрываем, кроме специальных случаев
      return true;
    } catch (error) {
      console.error('Should auto-close check error:', error);
      return false;
    }
  }

  shouldAutoCloseQuotes(editor, quoteChar, beforeCursor, afterCursor) {
    try {
      const session = editor.session;
      const cursor = editor.getCursorPosition();
      
      // Если курсор внутри существующей строки, не автозакрываем
      if (this.isInsideString(session, cursor.row, cursor.column)) {
        return false;
      }
      
      // Если после курсора уже есть такая же кавычка, не автозакрываем
      if (afterCursor.startsWith(quoteChar)) {
        return false;
      }
      
      // Если перед курсором нечетное количество кавычек, не автозакрываем
      const quotesBefore = (beforeCursor.match(new RegExp(`\\${quoteChar}`, 'g')) || []).length;
      if (quotesBefore % 2 !== 0) {
        return false;
      }
      
      return true;
    } catch (error) {
      console.error('Should auto-close quotes check error:', error);
      return false;
    }
  }

  isInStringOrComment(editor) {
    try {
      const session = editor.session;
      const cursor = editor.getCursorPosition();
      const tokens = session.getTokens(cursor.row);
      let inString = false;
      let inComment = false;
      
      for (let token of tokens) {
        if (token.type === 'string') {
          inString = true;
        } else if (token.type === 'comment') {
          inComment = true;
        }
      }
      
      return inString || inComment;
    } catch (error) {
      console.error('String or comment check error:', error);
      return false;
    }
  }

  isInsideString(session, row, column) {
    try {
      const tokens = session.getTokens(row);
      let currentPos = 0;
      let inString = false;
      
      for (let token of tokens) {
        const tokenEnd = currentPos + token.value.length;
        
        if (token.type === 'string') {
          if (column >= currentPos && column <= tokenEnd) {
            inString = true;
            break;
          }
        }
        
        currentPos = tokenEnd;
      }
      
      return inString;
    } catch (error) {
      console.error('Inside string check error:', error);
      return false;
    }
  }

  // 17. СИСТЕМА УМНОГО УДАЛЕНИЯ ПАРНЫХ СИМВОЛОВ
  addSmartDeletion() {
    try {
      if (typeof ace === 'undefined') {
        console.warn('⚠️ Ace editor not available for smart deletion');
        return;
      }

      // Ждем пока редактор будет доступен
      setTimeout(() => {
        if (!window.editor) {
          console.warn('⚠️ Editor not available for smart deletion');
          return;
        }

        const editor = window.editor;
        const self = this;
        
        editor.commands.on('afterExec', (e) => {
          if (e.command.name === 'backspace' || e.command.name === 'del') {
            self.handleSmartDeletion(e.editor, e.command.name);
          }
        });
        
        console.log('✅ Smart deletion system installed!');
      }, 1000);
    } catch (error) {
      console.error('❌ Smart deletion setup failed:', error);
    }
  }

  handleSmartDeletion(editor, command) {
    try {
      const session = editor.session;
      const cursor = editor.getCursorPosition();
      const line = session.getLine(cursor.row);
      
      const pairs = {
        '(': ')',
        '[': ']',
        '{': '}',
        '"': '"',
        "'": "'"
      };
      
      if (command === 'backspace') {
        // Удаление назад
        if (cursor.column > 0) {
          const beforeChar = line.charAt(cursor.column - 1);
          const afterChar = line.charAt(cursor.column);
          
          if (pairs[beforeChar] && afterChar === pairs[beforeChar]) {
            // Удаляем оба символа сразу
            session.remove({
              start: { row: cursor.row, column: cursor.column - 1 },
              end: { row: cursor.row, column: cursor.column + 1 }
            });
          }
        }
      } else if (command === 'del') {
        // Удаление вперед
        if (cursor.column < line.length) {
          const beforeChar = line.charAt(cursor.column - 1);
          const afterChar = line.charAt(cursor.column);
          
          if (pairs[beforeChar] && afterChar === pairs[beforeChar]) {
            // Удаляем оба символа сразу
            session.remove({
              start: { row: cursor.row, column: cursor.column - 1 },
              end: { row: cursor.row, column: cursor.column + 1 }
            });
          }
        }
      }
    } catch (error) {
      console.error('Smart deletion error:', error);
    }
  }

  // 18. СИСТЕМА АВТО-ДОПОЛНЕНИЯ ПРИ ТАБУЛЯЦИИ
  addTabCompletion() {
    try {
      if (typeof ace === 'undefined') {
        console.warn('⚠️ Ace editor not available for tab completion');
        return;
      }

      const defaultCommands = ace.require("ace/commands/default_commands");
      if (!defaultCommands || !defaultCommands.commandList) {
        console.warn('⚠️ Ace commands not available for tab completion');
        return;
      }
      
      const tabCommand = defaultCommands.commandList.find(cmd => cmd.name === 'indent');
      if (!tabCommand) {
        console.warn('⚠️ tab command not found');
        return;
      }

      const originalExec = tabCommand.exec;
      const self = this;
      
      tabCommand.exec = function(editor) {
        try {
          const session = editor.session;
          const cursor = editor.getCursorPosition();
          const selection = editor.getSelectionRange();
          
          // Если есть выделение - используем стандартное поведение
          if (!selection.isMultiLine() && selection.isEmpty()) {
            // Пытаемся выполнить автодополнение по Tab
            if (self.tryTabCompletion(editor, session, cursor)) {
              return; // Автодополнение сработало
            }
          }
          
          // Иначе стандартное поведение
          originalExec.call(this, editor);
        } catch (error) {
          console.error('Tab completion error:', error);
          // В случае ошибки выполняем стандартное поведение
          originalExec.call(this, editor);
        }
      };
      
      console.log('✅ Tab completion system installed!');
    } catch (error) {
      console.error('❌ Tab completion setup failed:', error);
    }
  }

  tryTabCompletion(editor, session, cursor) {
    try {
      const line = session.getLine(cursor.row);
      const beforeCursor = line.substring(0, cursor.column);
      const words = beforeCursor.trim().split(/\s+/);
      const currentWord = words[words.length - 1];
      
      // Если текущее слово - начало какого-то ключевого слова
      const completions = this.getTabCompletions(currentWord);
      
      if (completions.length === 1) {
        // Автодополняем слово
        const completion = completions[0];
        const startColumn = cursor.column - currentWord.length;
        
        session.replace({
          start: { row: cursor.row, column: startColumn },
          end: { row: cursor.row, column: cursor.column }
        }, completion);
        
        return true;
      }
      
      return false;
    } catch (error) {
      console.error('Tab completion execution error:', error);
      return false;
    }
  }

  getTabCompletions(prefix) {
    const keywords = [
      'extends', 'class_name', 'func', 'var', 'const', 'signal', 'enum',
      'static', 'onready', 'export', 'tool', 'if', 'elif', 'else', 'for',
      'while', 'match', 'return', 'break', 'continue', 'pass', 'and', 'or',
      'not', 'in', 'is', 'as', 'await', 'super', 'self', 'null', 'true', 'false'
    ];
    
    return keywords.filter(keyword => 
      keyword.startsWith(prefix) && keyword !== prefix
    );
  }

  async destroy() {
    console.log('🧹 GDScript MEGA plugin destroyed');
    // Cleanup при удалении плагина
    const stats = JSON.parse(localStorage.getItem('gdscript_stats') || '{}');
    console.log('📊 Final stats:', stats);
  }
}

// ФИНАЛЬНАЯ РЕГИСТРАЦИЯ ПЛАГИНА
if (window.acode) {
  const megaPlugin = new GDScriptMegaPlugin();
  
  acode.setPluginInit(plugin.id, async (baseUrl, $page, { cacheFileUrl, cacheFile }) => {
    if (!baseUrl.endsWith('/')) baseUrl += '/';
    megaPlugin.baseUrl = baseUrl;
    await megaPlugin.init($page, cacheFile, cacheFileUrl);
  });
  
  acode.setPluginUnmount(plugin.id, () => {
    megaPlugin.destroy();
  });
}

console.log('🎉 GDScript MEGA Plugin loaded successfully!');